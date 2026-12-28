-- 023: small English / Czech side flag on Unknown Photos ("Unknown Photos" / "Neznámé fotky").
-- Safe to re-run. Does not touch edit_log, family data, or existing photo bytes.
--
-- family_tree.unknown_photos.side is 'en' (English side, shown with a small Union flag) or 'cz' (Czech side,
-- shown with a small Czech flag). Every existing photo and every new photo defaults to 'en'.
-- Editors and admin choose the side when adding a photo (optional p_side on add_unknown_photo; missing or
-- empty means 'en'). Only Keith (admin) can change the side of a photo afterwards (set_unknown_photo_side).

alter table family_tree.unknown_photos add column if not exists side text not null default 'en';
alter table family_tree.unknown_photos drop constraint if exists unknown_photos_side_check;
alter table family_tree.unknown_photos add constraint unknown_photos_side_check check (side in ('en', 'cz'));

create or replace function public.list_unknown_photos(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', p.id, 'data_url', p.data_url, 'photo_hash', p.photo_hash,
      'caption', p.caption, 'hint', p.hint, 'photo_date', p.photo_date,
      'uploaded_by', p.uploaded_by, 'uploaded_at', p.uploaded_at, 'status', p.status,
      'side', coalesce(p.side, 'en'),
      'can_delete', u.role in ('admin', 'editor') and (lower(p.uploaded_by) = lower(u.username) or u.role = 'admin'),
      'tag_count', (select count(*) from family_tree.photo_tags t where t.photo_hash = p.photo_hash),
      'note_count', (select count(*) from family_tree.unknown_photo_notes n where n.unknown_photo_id = p.id),
      'agree_count', (select count(*) from family_tree.unknown_photo_votes v where v.unknown_photo_id = p.id),
      'tags', coalesce((select jsonb_agg(family_tree.photo_tag_out(t, u) || jsonb_build_object('agreed_by', family_tree.unknown_photo_voters('tag', t.id)) order by t.y, t.x, t.id)
                        from family_tree.photo_tags t where t.photo_hash = p.photo_hash), '[]'::jsonb),
      'notes', coalesce((select jsonb_agg(family_tree.unknown_photo_note_out(n, u) order by n.created_at, n.id)
                         from family_tree.unknown_photo_notes n where n.unknown_photo_id = p.id), '[]'::jsonb)
    ) order by p.uploaded_at desc, p.id desc)
    from family_tree.unknown_photos p), '[]'::jsonb);
end $$;

-- Same as 018 plus the optional p_side ('en' or 'cz'; missing or empty means 'en').
-- The old 5-argument version is dropped so a call without p_side is not ambiguous.
drop function if exists public.add_unknown_photo(text, text, text, text, text);
create or replace function public.add_unknown_photo(p_token text, p_data_url text, p_caption text, p_hint text, p_photo_date text, p_side text default 'en') returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; r family_tree.unknown_photos; v_side text := lower(coalesce(nullif(btrim(p_side), ''), 'en'));
begin
  u := family_tree.require_editor(p_token);
  if p_data_url is null or p_data_url !~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' then
    raise exception 'That does not look like a photo. / To nevypadá jako fotografie.' using errcode = '22023'; end if;
  if length(p_data_url) > 1300000 then
    raise exception 'That photo is too large (about 1.2 MB at most after shrinking). / Fotografie je příliš velká.' using errcode = '22023'; end if;
  if v_side not in ('en', 'cz') then
    raise exception 'The side must be English or Czech. / Strana musí být anglická, nebo česká.' using errcode = '22023'; end if;
  if exists (select 1 from family_tree.unknown_photos where photo_hash = md5(p_data_url)) then
    raise exception 'This photo is already in Unknown Photos. / Tato fotografie už je mezi neznámými fotkami.' using errcode = '22023'; end if;
  if (select count(*) from family_tree.unknown_photos) >= 500 then
    raise exception 'Unknown Photos already holds 500 photos.' using errcode = '22023'; end if;
  insert into family_tree.unknown_photos(data_url, caption, hint, photo_date, uploaded_by, side)
    values (p_data_url,
            nullif(left(btrim(coalesce(p_caption, '')), 200), ''),
            nullif(left(btrim(coalesce(p_hint, '')), 1000), ''),
            nullif(left(btrim(coalesce(p_photo_date, '')), 60), ''),
            u.username,
            v_side)
    returning * into r;
  return jsonb_build_object('id', r.id, 'photo_hash', r.photo_hash, 'status', r.status, 'side', r.side);
end $$;

-- Only Keith (admin) can move a photo between the English and Czech side afterwards.
create or replace function public.set_unknown_photo_side(p_token text, p_unknown_photo_id bigint, p_side text) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; v_side text := lower(btrim(coalesce(p_side, '')));
begin
  u := family_tree.require_user(p_token);
  if u.role <> 'admin' then
    raise exception 'Only Keith can change which side a photo belongs to. / Jen Keith může změnit, na kterou stranu fotografie patří.' using errcode = '42501'; end if;
  if v_side not in ('en', 'cz') then
    raise exception 'The side must be English or Czech. / Strana musí být anglická, nebo česká.' using errcode = '22023'; end if;
  update family_tree.unknown_photos set side = v_side where id = p_unknown_photo_id;
  if not found then raise exception 'No such photo.' using errcode = 'P0002'; end if;
  return jsonb_build_object('ok', true, 'id', p_unknown_photo_id, 'side', v_side);
end $$;

revoke all on function
  public.list_unknown_photos(text),
  public.add_unknown_photo(text, text, text, text, text, text),
  public.set_unknown_photo_side(text, bigint, text)
  from public;
grant execute on function
  public.list_unknown_photos(text),
  public.add_unknown_photo(text, text, text, text, text, text),
  public.set_unknown_photo_side(text, bigint, text)
  to anon, authenticated;

notify pgrst, 'reload schema';
