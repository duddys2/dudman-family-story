-- 021: per-user read/unread state for Fun Fact cards.
-- Each signed-in family member (including view-only accounts) can mark a Fun Fact as read or unread.
-- Only the caller's own state is stored and returned. Access only through security-definer RPCs,
-- the same pattern as 019_discovery_acks.

create table if not exists family_tree.fun_fact_reads (
  id bigint generated always as identity primary key,
  fact_id text not null check (fact_id ~ '^[a-z0-9][a-z0-9-]{0,199}$'),
  user_id integer references family_tree.users(id) on delete cascade,
  username text not null,
  is_read boolean not null default true,
  updated_at timestamptz not null default now()
);
create unique index if not exists fun_fact_reads_once_idx on family_tree.fun_fact_reads (fact_id, lower(username));
alter table family_tree.fun_fact_reads enable row level security;
revoke all on family_tree.fun_fact_reads from public, anon, authenticated;

create or replace function family_tree.fun_fact_reads_mine(p_username text) returns jsonb
language sql stable set search_path = family_tree, extensions, pg_temp as $$
  select coalesce(jsonb_object_agg(r.fact_id, r.is_read), '{}'::jsonb)
  from family_tree.fun_fact_reads r
  where lower(r.username) = lower(p_username)
$$;
revoke all on function family_tree.fun_fact_reads_mine(text) from public, anon, authenticated;

-- Returns { "fact-sets-of-twins": true, "fact-weston-wartime-trail": false, ... } for the caller only.
create or replace function public.list_fun_fact_reads(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return family_tree.fun_fact_reads_mine(u.username);
end $$;

-- Mark one fact read (p_read = true) or unread again (p_read = false).
create or replace function public.set_fun_fact_read(p_token text, p_fact_id text, p_read boolean) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; v_id text := btrim(coalesce(p_fact_id, ''));
begin
  u := family_tree.require_user(p_token);
  if v_id !~ '^[a-z0-9][a-z0-9-]{0,199}$' then
    raise exception 'Invalid fact id. / Neplatné ID zajímavosti.' using errcode = '22023'; end if;
  insert into family_tree.fun_fact_reads(fact_id, user_id, username, is_read, updated_at)
    values (v_id, u.id, u.username, coalesce(p_read, true), now())
    on conflict (fact_id, lower(username))
    do update set is_read = excluded.is_read, updated_at = now(), user_id = excluded.user_id;
  return family_tree.fun_fact_reads_mine(u.username);
end $$;

-- "Mark all read": set every listed fact to read for the caller.
create or replace function public.mark_all_fun_facts_read(p_token text, p_fact_ids text[]) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; v_id text;
begin
  u := family_tree.require_user(p_token);
  foreach v_id in array coalesce(p_fact_ids, '{}'::text[]) loop
    v_id := btrim(v_id);
    if v_id ~ '^[a-z0-9][a-z0-9-]{0,199}$' then
      insert into family_tree.fun_fact_reads(fact_id, user_id, username, is_read, updated_at)
        values (v_id, u.id, u.username, true, now())
        on conflict (fact_id, lower(username))
        do update set is_read = true, updated_at = now(), user_id = excluded.user_id;
    end if;
  end loop;
  return family_tree.fun_fact_reads_mine(u.username);
end $$;

revoke execute on function public.list_fun_fact_reads(text), public.set_fun_fact_read(text, text, boolean),
  public.mark_all_fun_facts_read(text, text[]) from public;
grant execute on function public.list_fun_fact_reads(text), public.set_fun_fact_read(text, text, boolean),
  public.mark_all_fun_facts_read(text, text[]) to anon, authenticated;

notify pgrst, 'reload schema';
