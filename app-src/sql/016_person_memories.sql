-- 016: Memories & stories on each person's profile (private to signed-in family).
-- Anyone signed in (including viewers) can read; editors and admin can add, and edit/delete their own;
-- admin can delete any. Each memory stores the original wording plus English and Czech versions.
-- Also: server-only helper so the translate-memory Edge Function can read the Gemini key from Vault.

create table if not exists family_tree.person_memories (
  id bigint generated always as identity primary key,
  person_id text not null,
  author_user_id integer references family_tree.users(id) on delete set null,
  author_name text not null,
  body_original text not null,
  lang_original text not null check (lang_original in ('en', 'cs')),
  body_en text,
  body_cs text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists person_memories_person_idx on family_tree.person_memories (person_id, created_at, id);
alter table family_tree.person_memories enable row level security;
revoke all on family_tree.person_memories from public, anon, authenticated;

create or replace function family_tree.memory_lang(p_lang text, p_body text) returns text
language sql immutable set search_path = family_tree, extensions, pg_temp as $$
  select case
    when lower(coalesce(p_lang, '')) in ('cs', 'cz') then 'cs'
    when lower(coalesce(p_lang, '')) = 'en' then 'en'
    when coalesce(p_body, '') ~ '[ěščřžýáíéůúťďňĚŠČŘŽÝÁÍÉŮÚŤĎŇ]' then 'cs'
    else 'en' end
$$;
revoke all on function family_tree.memory_lang(text, text) from public, anon, authenticated;

create or replace function family_tree.memory_out(m family_tree.person_memories, u family_tree.users) returns jsonb
language sql stable set search_path = family_tree, extensions, pg_temp as $$
  select jsonb_build_object(
    'id', m.id, 'person_id', m.person_id, 'author_user_id', m.author_user_id, 'author_name', m.author_name,
    'body_original', m.body_original, 'lang_original', m.lang_original,
    'body_en', coalesce(nullif(m.body_en, ''), m.body_original),
    'body_cs', coalesce(nullif(m.body_cs, ''), m.body_original),
    'translated', (coalesce(m.body_en, '') <> '' and coalesce(m.body_cs, '') <> '' and m.body_en <> m.body_cs),
    'created_at', m.created_at, 'updated_at', m.updated_at,
    'can_edit', u.role in ('admin', 'editor') and m.author_user_id = u.id,
    'can_delete', (u.role in ('admin', 'editor') and m.author_user_id = u.id) or u.role = 'admin')
$$;
revoke all on function family_tree.memory_out(family_tree.person_memories, family_tree.users) from public, anon, authenticated;

create or replace function public.list_person_memories(p_token text, p_person_id text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(family_tree.memory_out(m, u) order by m.created_at, m.id)
                   from family_tree.person_memories m where m.person_id = p_person_id), '[]'::jsonb);
end $$;

create or replace function public.list_memory_counts(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
begin
  perform family_tree.require_user(p_token);
  return coalesce((select jsonb_object_agg(person_id, n) from (
    select person_id, count(*) n from family_tree.person_memories group by person_id) x), '{}'::jsonb);
end $$;

create or replace function public.add_person_memory(p_token text, p_person_id text, p_body text, p_lang text, p_body_en text, p_body_cs text) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; m family_tree.person_memories; v_body text; v_lang text;
begin
  u := family_tree.require_editor(p_token);
  v_body := btrim(coalesce(p_body, ''));
  if v_body = '' then raise exception 'Please write a memory first. / Nejprve prosím napište vzpomínku.' using errcode = '22023'; end if;
  if length(v_body) > 6000 then raise exception 'That memory is too long (6000 characters at most). / Vzpomínka je příliš dlouhá (nejvýše 6000 znaků).' using errcode = '22023'; end if;
  if family_tree.find_in((select data from family_tree.content where key = 'data'), 'people', p_person_id) is null then
    raise exception 'No such person.' using errcode = '22023'; end if;
  if (select count(*) from family_tree.person_memories where person_id = p_person_id) >= 200 then
    raise exception 'This person already has 200 memories.' using errcode = '22023'; end if;
  v_lang := family_tree.memory_lang(p_lang, v_body);
  insert into family_tree.person_memories(person_id, author_user_id, author_name, body_original, lang_original, body_en, body_cs)
    values (p_person_id, u.id, u.username, v_body, v_lang,
            case when v_lang = 'en' then v_body else nullif(left(btrim(coalesce(p_body_en, '')), 9000), '') end,
            case when v_lang = 'cs' then v_body else nullif(left(btrim(coalesce(p_body_cs, '')), 9000), '') end)
    returning * into m;
  return family_tree.memory_out(m, u);
end $$;

create or replace function public.update_person_memory(p_token text, p_id bigint, p_body text, p_lang text, p_body_en text, p_body_cs text) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; m family_tree.person_memories; v_body text; v_lang text;
begin
  u := family_tree.require_editor(p_token);
  select * into m from family_tree.person_memories where id = p_id for update;
  if not found then raise exception 'No such memory.' using errcode = 'P0002'; end if;
  if m.author_user_id is distinct from u.id then
    raise exception 'Only the person who wrote this memory can edit it. / Tuto vzpomínku může upravit jen ten, kdo ji napsal.' using errcode = '42501'; end if;
  v_body := btrim(coalesce(p_body, ''));
  if v_body = '' then raise exception 'Please write a memory first. / Nejprve prosím napište vzpomínku.' using errcode = '22023'; end if;
  if length(v_body) > 6000 then raise exception 'That memory is too long (6000 characters at most). / Vzpomínka je příliš dlouhá (nejvýše 6000 znaků).' using errcode = '22023'; end if;
  v_lang := family_tree.memory_lang(p_lang, v_body);
  update family_tree.person_memories set
    body_original = v_body, lang_original = v_lang,
    body_en = case when v_lang = 'en' then v_body else nullif(left(btrim(coalesce(p_body_en, '')), 9000), '') end,
    body_cs = case when v_lang = 'cs' then v_body else nullif(left(btrim(coalesce(p_body_cs, '')), 9000), '') end,
    updated_at = now()
  where id = p_id returning * into m;
  return family_tree.memory_out(m, u);
end $$;

create or replace function public.delete_person_memory(p_token text, p_id bigint) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; m family_tree.person_memories;
begin
  u := family_tree.require_editor(p_token);
  select * into m from family_tree.person_memories where id = p_id for update;
  if not found then raise exception 'No such memory.' using errcode = 'P0002'; end if;
  if not ((m.author_user_id = u.id) or u.role = 'admin') then
    raise exception 'Only the person who wrote this memory (or Keith) can delete it. / Tuto vzpomínku může smazat jen ten, kdo ji napsal (nebo Keith).' using errcode = '42501'; end if;
  delete from family_tree.person_memories where id = p_id;
  return jsonb_build_object('ok', true, 'id', p_id);
end $$;

-- Server-only: lets the translate-memory Edge Function (service role) read the Gemini key stored in Vault.
create or replace function public.ft_translation_key() returns text
language sql stable security definer set search_path = vault, pg_temp as $$
  select decrypted_secret from vault.decrypted_secrets where name = 'gemini_api_key' limit 1
$$;
revoke all on function public.ft_translation_key() from public, anon, authenticated;
grant execute on function public.ft_translation_key() to service_role;

revoke execute on function
  public.list_person_memories(text, text),
  public.list_memory_counts(text),
  public.add_person_memory(text, text, text, text, text, text),
  public.update_person_memory(text, bigint, text, text, text, text),
  public.delete_person_memory(text, bigint)
from public;
grant execute on function
  public.list_person_memories(text, text),
  public.list_memory_counts(text),
  public.add_person_memory(text, text, text, text, text, text),
  public.update_person_memory(text, bigint, text, text, text, text),
  public.delete_person_memory(text, bigint)
to anon, authenticated;

notify pgrst, 'reload schema';
