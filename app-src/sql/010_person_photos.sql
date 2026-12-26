-- 010: Family photo uploads. Anyone signed in can add a photo to any person's card; uploader or Keith can delete it.
-- Applied to Supabase project kjpfffpjdenkkitijbsc on 2026-12-12. Safe to re-run.
-- (family_tree.photos is the older scan/album-image store and is left untouched.)

create table if not exists family_tree.person_photos (
  id bigint generated always as identity primary key,
  person_id text not null,
  caption text,
  photo_date text,
  data_url text not null,
  uploaded_by text not null,
  uploaded_at timestamptz not null default now()
);
create index if not exists person_photos_person_idx on family_tree.person_photos (person_id, uploaded_at desc);
alter table family_tree.person_photos enable row level security;
revoke all on family_tree.person_photos from public, anon, authenticated;

create or replace function public.list_person_photos(p_token text, p_person_id text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
begin
  perform family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(to_jsonb(x) order by x.uploaded_at desc, x.id desc) from (
    select id, person_id, caption, photo_date, data_url, uploaded_by, uploaded_at
    from family_tree.person_photos where person_id = p_person_id) x), '[]'::jsonb);
end $$;

create or replace function public.add_person_photo(p_token text, p_person_id text, p_data_url text, p_caption text default null, p_photo_date text default null) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; r family_tree.person_photos;
begin
  u := family_tree.require_user(p_token);
  if coalesce(trim(p_person_id), '') = '' then raise exception 'Choose a person first.' using errcode = '22023'; end if;
  if p_data_url is null or p_data_url !~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' then
    raise exception 'That does not look like a photo.' using errcode = '22023'; end if;
  if length(p_data_url) > 1300000 then raise exception 'That photo is too large (about 1.2 MB at most after shrinking).' using errcode = '22023'; end if;
  if (select count(*) from family_tree.person_photos where person_id = p_person_id) >= 40 then
    raise exception 'This person already has 40 photos.' using errcode = '22023'; end if;
  if family_tree.find_in((select data from family_tree.content where key = 'data'), 'people', p_person_id) is null then
    raise exception 'No such person.' using errcode = '22023'; end if;
  insert into family_tree.person_photos(person_id, caption, photo_date, data_url, uploaded_by)
    values (p_person_id, nullif(left(trim(coalesce(p_caption, '')), 200), ''), nullif(left(trim(coalesce(p_photo_date, '')), 60), ''), p_data_url, u.username)
    returning * into r;
  return to_jsonb(r);
end $$;

create or replace function public.delete_person_photo(p_token text, p_photo_id bigint) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; r family_tree.person_photos;
begin
  u := family_tree.require_user(p_token);
  select * into r from family_tree.person_photos where id = p_photo_id for update;
  if not found then raise exception 'No such photo.' using errcode = 'P0002'; end if;
  if lower(r.uploaded_by) <> lower(u.username) and lower(u.username) <> 'keith dudman' then
    raise exception 'Only the person who added this photo (or Keith) can delete it.' using errcode = '42501'; end if;
  delete from family_tree.person_photos where id = p_photo_id;
  return jsonb_build_object('ok', true, 'id', p_photo_id);
end $$;

revoke execute on function public.list_person_photos(text,text), public.add_person_photo(text,text,text,text,text), public.delete_person_photo(text,bigint) from public;
grant execute on function public.list_person_photos(text,text), public.add_person_photo(text,text,text,text,text), public.delete_person_photo(text,bigint) to anon, authenticated;

-- What's New now also lists the last 10 photo uploads (metadata only, no image bytes).
create or replace function public.get_whats_new(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  v_edits jsonb; v_answers jsonb; v_leads jsonb; v_sugg jsonb; v_photos jsonb; v_latest timestamptz;
begin
  perform family_tree.require_user(p_token);

  select coalesce(jsonb_agg(to_jsonb(x) order by x.ts desc, x.id desc), '[]'::jsonb) into v_edits
  from (
    select e.id, e.ts, e.username, e.kind, e.person_id, e.label, e.summary
    from family_tree.edit_log e
    where e.undone_at is null
      and e.kind <> 'undo'
      and e.id <> 277                                   -- internal repair of 12 Dec 2026
      and coalesce(e.label, '') not ilike '%restore%'
      and coalesce(e.summary, '') not ilike 'repair:%'
      and lower(coalesce(e.username, '')) <> 'admin'
    order by e.ts desc, e.id desc
    limit 25
  ) x;

  select coalesce(jsonb_agg(to_jsonb(x) order by x.updated_at desc), '[]'::jsonb) into v_answers
  from (
    select q.k, q.note, q.updated_by, q.updated_at
    from family_tree.question_notes q
    where coalesce(trim(q.note), '') <> ''
    order by q.updated_at desc
    limit 15
  ) x;

  select coalesce(jsonb_agg(to_jsonb(x) order by x.at desc), '[]'::jsonb) into v_leads
  from (
    select l.key, l.title, l.status, l.worth_pursuing, l.decided_by, l.decided_at, l.pursued_by, l.pursued_at,
           greatest(l.decided_at, l.pursued_at, l.updated_at) as at
    from family_tree.public_record_leads l
    where l.status <> 'unverified' or l.worth_pursuing
    order by greatest(l.decided_at, l.pursued_at, l.updated_at) desc nulls last, l.id desc
    limit 15
  ) x;

  select coalesce(jsonb_agg(to_jsonb(x) order by x.at desc), '[]'::jsonb) into v_sugg
  from (
    select s.id, s.name, s.status, s.suggested_by, s.suggested_at, greatest(s.suggested_at, s.updated_at) as at
    from family_tree.suggested_relatives s
    order by greatest(s.suggested_at, s.updated_at) desc, s.id desc
    limit 15
  ) x;

  select coalesce(jsonb_agg(to_jsonb(x) order by x.uploaded_at desc, x.id desc), '[]'::jsonb) into v_photos
  from (
    select p.id, p.person_id, p.caption, p.uploaded_by, p.uploaded_at
    from family_tree.person_photos p
    order by p.uploaded_at desc, p.id desc
    limit 10
  ) x;

  v_latest := greatest(
    (select max((e->>'ts')::timestamptz) from jsonb_array_elements(v_edits) e),
    (select max((a->>'updated_at')::timestamptz) from jsonb_array_elements(v_answers) a),
    (select max((l->>'at')::timestamptz) from jsonb_array_elements(v_leads) l),
    (select max((s->>'at')::timestamptz) from jsonb_array_elements(v_sugg) s),
    (select max((ph->>'uploaded_at')::timestamptz) from jsonb_array_elements(v_photos) ph));

  return jsonb_build_object('edits', v_edits, 'answers', v_answers, 'leads', v_leads,
                            'suggestions', v_sugg, 'photos', v_photos, 'latest_ts', v_latest, 'server_now', now());
end $$;

revoke execute on function public.get_whats_new(text) from public;
grant execute on function public.get_whats_new(text) to anon, authenticated;

notify pgrst, 'reload schema';
