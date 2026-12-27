-- 017: Face tags on family photos (interactive face tagging in the photo lightbox).
-- Applied to Supabase project kjpfffpjdenkkitijbsc on 2026-12-27. Safe to re-run.
--
-- Tags are keyed by photo_hash = md5(data_url), so every copy of the same picture (for example the
-- "Watsons + Family" photo attached to six profiles) shares exactly the same face tags.
--
-- Box coordinates: x, y, w, h are percentages (0..100) of the image. (x, y) is the TOP-LEFT corner of the
-- box, w is its width as a percentage of the image width, h is its height as a percentage of the image height.
--
-- Anyone signed in (including viewers) can read tags; editors and admin can add tags; the person who added a
-- tag, or the admin (Keith Dudman), can delete it. Does not touch edit_log or existing photo bytes.

alter table family_tree.person_photos add column if not exists photo_hash text generated always as (md5(data_url)) stored;
create index if not exists person_photos_hash_idx on family_tree.person_photos (photo_hash);

create table if not exists family_tree.photo_tags (
  id bigint generated always as identity primary key,
  photo_hash text not null,
  person_id text,
  label text not null,
  x numeric not null,
  y numeric not null,
  w numeric not null,
  h numeric not null,
  created_by text not null,
  created_at timestamptz not null default now(),
  seeded boolean not null default false,
  constraint photo_tags_box_chk check (x >= 0 and y >= 0 and w > 0 and h > 0 and x + w <= 100.01 and y + h <= 100.01)
);
create index if not exists photo_tags_hash_idx on family_tree.photo_tags (photo_hash, id);
alter table family_tree.photo_tags enable row level security;
revoke all on family_tree.photo_tags from public, anon, authenticated;

-- Pixel size of a stored photo (JPEG, PNG or WebP), so a tagged box can be turned into a portrait focus/zoom.
create or replace function family_tree.photo_dims(p_data_url text) returns jsonb
language plpgsql immutable set search_path = family_tree, extensions, pg_temp as $$
declare
  b bytea; n int; i int; m int; w int; h int; fourcc text;
begin
  if p_data_url is null or position(',' in p_data_url) = 0 then return null; end if;
  begin
    b := decode(split_part(p_data_url, ',', 2), 'base64');
  exception when others then return null;
  end;
  n := length(b);
  if n < 30 then return null; end if;
  if get_byte(b, 0) = 137 and get_byte(b, 1) = 80 then -- PNG: IHDR width/height at bytes 16..23
    w := ((get_byte(b, 16)::bigint << 24) | (get_byte(b, 17) << 16) | (get_byte(b, 18) << 8) | get_byte(b, 19))::int;
    h := ((get_byte(b, 20)::bigint << 24) | (get_byte(b, 21) << 16) | (get_byte(b, 22) << 8) | get_byte(b, 23))::int;
    return jsonb_build_object('w', w, 'h', h);
  end if;
  if get_byte(b, 0) = 82 and get_byte(b, 1) = 73 and get_byte(b, 8) = 87 and get_byte(b, 9) = 69 then -- WebP
    fourcc := encode(substring(b from 13 for 4), 'escape');
    if fourcc = 'VP8X' then
      w := 1 + get_byte(b, 24) + (get_byte(b, 25) << 8) + (get_byte(b, 26) << 16);
      h := 1 + get_byte(b, 27) + (get_byte(b, 28) << 8) + (get_byte(b, 29) << 16);
      return jsonb_build_object('w', w, 'h', h);
    elsif fourcc = 'VP8L' then
      w := 1 + get_byte(b, 21) + ((get_byte(b, 22) & 63) << 8);
      h := 1 + ((get_byte(b, 22) >> 6) & 3) + (get_byte(b, 23) << 2) + ((get_byte(b, 24) & 15) << 10);
      return jsonb_build_object('w', w, 'h', h);
    elsif fourcc = 'VP8 ' then
      w := (get_byte(b, 26) + (get_byte(b, 27) << 8)) & 16383;
      h := (get_byte(b, 28) + (get_byte(b, 29) << 8)) & 16383;
      return jsonb_build_object('w', w, 'h', h);
    end if;
    return null;
  end if;
  if get_byte(b, 0) = 255 and get_byte(b, 1) = 216 then -- JPEG: walk the segments to a SOF marker
    i := 2;
    while i < n - 9 loop
      if get_byte(b, i) <> 255 then i := i + 1; continue; end if;
      m := get_byte(b, i + 1);
      if m = 255 then i := i + 1; continue; end if;
      if m = 216 or m = 1 or (m >= 208 and m <= 215) then i := i + 2; continue; end if;
      if m in (192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207) then
        h := get_byte(b, i + 5) * 256 + get_byte(b, i + 6);
        w := get_byte(b, i + 7) * 256 + get_byte(b, i + 8);
        return jsonb_build_object('w', w, 'h', h);
      end if;
      if m = 218 then exit; end if; -- start of scan: no SOF found
      i := i + 2 + get_byte(b, i + 2) * 256 + get_byte(b, i + 3);
    end loop;
  end if;
  return null;
end $$;
revoke all on function family_tree.photo_dims(text) from public, anon, authenticated;

-- Portrait focus {x, y, zoom} that tightly frames a tagged box.
-- The square tree thumbnail shows a square of side min(W, H) / zoom pixels, centred on (x, y).
-- We choose the zoom so that square is about 1.35x the longer side of the tagged box (a little room around the face).
create or replace function family_tree.focus_from_tag_box(p_data_url text, p_x numeric, p_y numeric, p_w numeric, p_h numeric) returns jsonb
language plpgsql immutable set search_path = family_tree, extensions, pg_temp as $$
declare d jsonb; iw numeric; ih numeric; side numeric; z numeric;
begin
  d := family_tree.photo_dims(p_data_url);
  iw := coalesce((d->>'w')::numeric, 1000);
  ih := coalesce((d->>'h')::numeric, 1000);
  if iw <= 0 or ih <= 0 then iw := 1000; ih := 1000; end if;
  side := greatest(p_w / 100 * iw, p_h / 100 * ih);
  z := case when side > 0 then least(iw, ih) / (side * 1.35) else 1 end;
  return family_tree.sanitize_photo_focus(jsonb_build_object('x', p_x + p_w / 2, 'y', p_y + p_h / 2, 'zoom', round(z, 2)));
end $$;
revoke all on function family_tree.focus_from_tag_box(text, numeric, numeric, numeric, numeric) from public, anon, authenticated;

create or replace function family_tree.photo_tag_out(t family_tree.photo_tags, u family_tree.users) returns jsonb
language sql stable set search_path = family_tree, extensions, pg_temp as $$
  select jsonb_build_object(
    'id', t.id, 'photo_hash', t.photo_hash, 'person_id', t.person_id, 'label', t.label,
    'x', t.x, 'y', t.y, 'w', t.w, 'h', t.h,
    'created_by', t.created_by, 'created_at', t.created_at, 'seeded', t.seeded,
    'can_delete', u.role in ('admin', 'editor') and (lower(t.created_by) = lower(u.username) or u.role = 'admin'))
$$;
revoke all on function family_tree.photo_tag_out(family_tree.photo_tags, family_tree.users) from public, anon, authenticated;

create or replace function public.list_person_photos(p_token text, p_person_id text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
begin
  perform family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(to_jsonb(x) order by x.is_primary desc, x.uploaded_at desc, x.id desc) from (
    select id, person_id, caption, photo_date, data_url, uploaded_by, uploaded_at, focus, is_primary, photo_hash
    from family_tree.person_photos where person_id = p_person_id) x), '[]'::jsonb);
end $$;

create or replace function public.list_photo_tags(p_token text, p_photo_id bigint) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; v_hash text;
begin
  u := family_tree.require_user(p_token);
  select photo_hash into v_hash from family_tree.person_photos where id = p_photo_id;
  if v_hash is null then raise exception 'No such photo.' using errcode = 'P0002'; end if;
  return coalesce((select jsonb_agg(family_tree.photo_tag_out(t, u) order by t.y, t.x, t.id)
                   from family_tree.photo_tags t where t.photo_hash = v_hash), '[]'::jsonb);
end $$;

create or replace function public.add_photo_tag(
  p_token text,
  p_photo_id bigint,
  p_person_id text,
  p_label text,
  p_x numeric,
  p_y numeric,
  p_w numeric,
  p_h numeric,
  p_link_to_person boolean default true,
  p_set_primary boolean default false
) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users;
  ph family_tree.person_photos;
  t family_tree.photo_tags;
  v_pid text := nullif(btrim(coalesce(p_person_id, '')), '');
  v_label text := btrim(coalesce(p_label, ''));
  v_person jsonb;
  vx numeric; vy numeric; vw numeric; vh numeric;
  v_linked boolean := false;
  v_linked_id bigint;
  v_primary boolean := false;
  v_focus jsonb;
begin
  u := family_tree.require_editor(p_token);
  select * into ph from family_tree.person_photos where id = p_photo_id;
  if not found then raise exception 'No such photo.' using errcode = 'P0002'; end if;
  if v_pid is not null then
    v_person := family_tree.find_in((select data from family_tree.content where key = 'data'), 'people', v_pid);
    if v_person is null then raise exception 'No such person.' using errcode = '22023'; end if;
    if v_label = '' then
      v_label := btrim(concat_ws(' ', nullif(v_person->>'given', ''), nullif(v_person->>'surname', '')));
    end if;
  end if;
  if v_label = '' then raise exception 'Please choose a person or type a name. / Vyberte prosím osobu nebo napište jméno.' using errcode = '22023'; end if;
  v_label := left(v_label, 120);
  if p_x is null or p_y is null or p_w is null or p_h is null then
    raise exception 'Please draw a box around the face first. / Nejprve prosím označte obličej rámečkem.' using errcode = '22023'; end if;
  vw := round(least(100, greatest(0.5, p_w)), 2);
  vh := round(least(100, greatest(0.5, p_h)), 2);
  vx := round(least(100 - vw, greatest(0, p_x)), 2);
  vy := round(least(100 - vh, greatest(0, p_y)), 2);
  if (select count(*) from family_tree.photo_tags where photo_hash = ph.photo_hash) >= 100 then
    raise exception 'This photo already has 100 face tags.' using errcode = '22023'; end if;
  if v_pid is not null and exists (select 1 from family_tree.photo_tags where photo_hash = ph.photo_hash and person_id = v_pid) then
    raise exception 'This person is already tagged on this photo. / Tato osoba je už na této fotografii označena.' using errcode = '22023'; end if;

  insert into family_tree.photo_tags(photo_hash, person_id, label, x, y, w, h, created_by)
    values (ph.photo_hash, v_pid, v_label, vx, vy, vw, vh, u.username)
    returning * into t;

  if v_pid is not null and coalesce(p_link_to_person, true) then
    select id into v_linked_id from family_tree.person_photos
      where person_id = v_pid and photo_hash = ph.photo_hash order by id limit 1;
    if v_linked_id is null then
      if (select count(*) from family_tree.person_photos where person_id = v_pid) >= 40 then
        raise exception 'This person already has 40 photos.' using errcode = '22023'; end if;
      v_focus := family_tree.focus_from_tag_box(ph.data_url, vx, vy, vw, vh);
      v_primary := coalesce(p_set_primary, false);
      if v_primary then
        update family_tree.person_photos set is_primary = false where person_id = v_pid and is_primary;
      end if;
      insert into family_tree.person_photos(person_id, caption, photo_date, data_url, uploaded_by, focus, is_primary)
        values (v_pid, ph.caption, ph.photo_date, ph.data_url, u.username, v_focus, v_primary)
        returning id into v_linked_id;
      v_linked := true;
    elsif coalesce(p_set_primary, false) then
      update family_tree.person_photos set is_primary = false where person_id = v_pid and id <> v_linked_id and is_primary;
      update family_tree.person_photos set is_primary = true where id = v_linked_id;
      v_primary := true;
    end if;
  end if;

  return jsonb_build_object('tag', family_tree.photo_tag_out(t, u), 'linked', v_linked,
                            'linked_photo_id', v_linked_id, 'linked_person_id', case when v_linked_id is null then null else v_pid end,
                            'linked_primary', v_primary);
end $$;

create or replace function public.delete_photo_tag(p_token text, p_tag_id bigint) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; t family_tree.photo_tags;
begin
  u := family_tree.require_editor(p_token);
  select * into t from family_tree.photo_tags where id = p_tag_id for update;
  if not found then raise exception 'No such face tag.' using errcode = 'P0002'; end if;
  if lower(t.created_by) <> lower(u.username) and u.role <> 'admin' then
    raise exception 'Only the person who added this tag (or Keith) can remove it. / Tento štítek může odebrat jen ten, kdo ho přidal (nebo Keith).' using errcode = '42501'; end if;
  delete from family_tree.photo_tags where id = p_tag_id;
  return jsonb_build_object('ok', true, 'id', p_tag_id);
end $$;

revoke execute on function
  public.list_person_photos(text, text),
  public.list_photo_tags(text, bigint),
  public.add_photo_tag(text, bigint, text, text, numeric, numeric, numeric, numeric, boolean, boolean),
  public.delete_photo_tag(text, bigint)
from public;
grant execute on function
  public.list_person_photos(text, text),
  public.list_photo_tags(text, bigint),
  public.add_photo_tag(text, bigint, text, text, numeric, numeric, numeric, numeric, boolean, boolean),
  public.delete_photo_tag(text, bigint)
to anon, authenticated;

notify pgrst, 'reload schema';

-- Seed: one face tag per existing person_photos row that has a focus point (run 2026-12-27; idempotent).
-- The box is a square in pixels centred on the focus point, with side = min(image width, height) / zoom * 0.45,
-- converted to percentages; (x, y) is the top-left corner. Later uploads are not seeded automatically.
with src as (
  select p.id, p.person_id, p.photo_hash,
         (p.focus->>'x')::numeric fx, (p.focus->>'y')::numeric fy, greatest(1, (p.focus->>'zoom')::numeric) fz,
         (family_tree.photo_dims(p.data_url)->>'w')::numeric iw,
         (family_tree.photo_dims(p.data_url)->>'h')::numeric ih
  from family_tree.person_photos p
  where p.focus is not null and p.person_id is not null
),
pct as (
  select s.*, (least(iw, ih) / fz * 0.45) / iw * 100 wp, (least(iw, ih) / fz * 0.45) / ih * 100 hp from src s
),
clamped as (
  select p.*, round(greatest(0, least(100 - wp, fx - wp / 2)), 2) bx, round(greatest(0, least(100 - hp, fy - hp / 2)), 2) by, round(wp, 2) bw, round(hp, 2) bh from pct p
),
named as (
  select c.*, btrim(concat_ws(' ', nullif(pp->>'given', ''), nullif(pp->>'surname', ''))) label
  from clamped c
  left join lateral (
    select e pp from family_tree.content ct, jsonb_array_elements(ct.data->'people') e
    where ct.key = 'data' and e->>'id' = c.person_id limit 1
  ) n on true
)
insert into family_tree.photo_tags(photo_hash, person_id, label, x, y, w, h, created_by, seeded)
select n.photo_hash, n.person_id, coalesce(nullif(n.label, ''), n.person_id), n.bx, n.by, n.bw, n.bh, 'Keith Dudman', true
from named n
where not exists (select 1 from family_tree.photo_tags t where t.photo_hash = n.photo_hash and t.person_id = n.person_id);
