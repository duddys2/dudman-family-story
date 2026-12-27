-- 015: Portrait focal point & zoom (focus jsonb), primary portrait flag, and tree portrait listing.
-- Backwards-compatible; does not modify existing photo bytes or edit_log.

alter table family_tree.person_photos add column if not exists focus jsonb;
alter table family_tree.person_photos add column if not exists is_primary boolean not null default false;

create or replace function family_tree.sanitize_photo_focus(p_focus jsonb) returns jsonb
language plpgsql immutable set search_path = family_tree, extensions, pg_temp as $$
declare
  vx numeric; vy numeric; vz numeric;
begin
  if p_focus is null or jsonb_typeof(p_focus) = 'null' then
    return null;
  end if;
  if jsonb_typeof(p_focus) <> 'object' then
    raise exception 'Invalid photo focus.' using errcode = '22023';
  end if;
  vx := coalesce((p_focus->>'x')::numeric, 50);
  vy := coalesce((p_focus->>'y')::numeric, 50);
  vz := coalesce((p_focus->>'zoom')::numeric, 1);
  vx := round(greatest(0, least(100, vx)), 2);
  vy := round(greatest(0, least(100, vy)), 2);
  vz := round(greatest(1, least(4, vz)), 2);
  return jsonb_build_object('x', vx, 'y', vy, 'zoom', vz);
end $$;
revoke all on function family_tree.sanitize_photo_focus(jsonb) from public, anon, authenticated;

create or replace function public.list_person_photos(p_token text, p_person_id text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
begin
  perform family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(to_jsonb(x) order by x.is_primary desc, x.uploaded_at desc, x.id desc) from (
    select id, person_id, caption, photo_date, data_url, uploaded_by, uploaded_at, focus, is_primary
    from family_tree.person_photos where person_id = p_person_id) x), '[]'::jsonb);
end $$;

create or replace function public.list_tree_portraits(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
begin
  perform family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(to_jsonb(x)) from (
    select distinct on (person_id) id, person_id, data_url, focus, caption, is_primary
    from family_tree.person_photos
    order by person_id, is_primary desc, uploaded_at desc, id desc
  ) x), '[]'::jsonb);
end $$;

drop function if exists public.add_person_photo(text, text, text, text, text);
create or replace function public.add_person_photo(
  p_token text,
  p_person_id text,
  p_data_url text,
  p_caption text default null,
  p_photo_date text default null,
  p_focus jsonb default null,
  p_is_primary boolean default false
) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users;
  r family_tree.person_photos;
  v_focus jsonb;
  v_primary boolean := coalesce(p_is_primary, false);
begin
  u := family_tree.require_editor(p_token);
  if coalesce(trim(p_person_id), '') = '' then raise exception 'Choose a person first.' using errcode = '22023'; end if;
  if p_data_url is null or p_data_url !~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' then
    raise exception 'That does not look like a photo.' using errcode = '22023'; end if;
  if length(p_data_url) > 1300000 then raise exception 'That photo is too large (about 1.2 MB at most after shrinking).' using errcode = '22023'; end if;
  if (select count(*) from family_tree.person_photos where person_id = p_person_id) >= 40 then
    raise exception 'This person already has 40 photos.' using errcode = '22023'; end if;
  if family_tree.find_in((select data from family_tree.content where key = 'data'), 'people', p_person_id) is null then
    raise exception 'No such person.' using errcode = '22023'; end if;
  v_focus := family_tree.sanitize_photo_focus(p_focus);
  if v_primary then
    update family_tree.person_photos set is_primary = false where person_id = p_person_id and is_primary;
  end if;
  insert into family_tree.person_photos(person_id, caption, photo_date, data_url, uploaded_by, focus, is_primary)
    values (p_person_id, nullif(left(trim(coalesce(p_caption, '')), 200), ''), nullif(left(trim(coalesce(p_photo_date, '')), 60), ''), p_data_url, u.username, v_focus, v_primary)
    returning * into r;
  return to_jsonb(r);
end $$;

create or replace function public.update_person_photo_focus(
  p_token text,
  p_photo_id bigint,
  p_focus jsonb default null,
  p_is_primary boolean default null,
  p_clear_focus boolean default false
) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users;
  r family_tree.person_photos;
  v_focus jsonb;
begin
  u := family_tree.require_editor(p_token);
  select * into r from family_tree.person_photos where id = p_photo_id for update;
  if not found then raise exception 'No such photo.' using errcode = 'P0002'; end if;
  if coalesce(p_clear_focus, false) then
    v_focus := null;
  elsif p_focus is not null then
    v_focus := family_tree.sanitize_photo_focus(p_focus);
  else
    v_focus := r.focus;
  end if;
  if p_is_primary is true then
    update family_tree.person_photos set is_primary = false where person_id = r.person_id and id <> r.id and is_primary;
  end if;
  update family_tree.person_photos
     set focus = v_focus,
         is_primary = coalesce(p_is_primary, is_primary)
   where id = r.id
   returning * into r;
  return jsonb_build_object('ok', true, 'id', r.id, 'person_id', r.person_id, 'focus', r.focus, 'is_primary', r.is_primary);
end $$;

revoke execute on function
  public.list_person_photos(text, text),
  public.list_tree_portraits(text),
  public.add_person_photo(text, text, text, text, text, jsonb, boolean),
  public.update_person_photo_focus(text, bigint, jsonb, boolean, boolean)
from public;

grant execute on function
  public.list_person_photos(text, text),
  public.list_tree_portraits(text),
  public.add_person_photo(text, text, text, text, text, jsonb, boolean),
  public.update_person_photo_focus(text, bigint, jsonb, boolean, boolean)
to anon, authenticated;

notify pgrst, 'reload schema';
