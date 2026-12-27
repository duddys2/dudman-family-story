-- 018: Unknown Photos tab ("Unknown Photos" / "Neznámé fotky"): mystery family photos that relatives can help identify.
-- Safe to re-run. Does not touch edit_log or existing photo bytes.
--
-- family_tree.unknown_photos.photo_hash = md5(data_url), exactly like family_tree.person_photos.photo_hash, so the
-- face tags in family_tree.photo_tags (keyed by photo_hash) work on unknown photos too, and stay shared if the same
-- picture is later copied onto a person's profile.
--
-- Unknown photos are addressed by NEGATIVE photo ids in the face-tag RPCs: unknown photo id N is passed as
-- p_photo_id = -N. Positive ids keep meaning family_tree.person_photos.id, so existing callers are unchanged.
--
-- One-tap agreements ("Yes, that's right") live in family_tree.unknown_photo_votes, one row per person per
-- face tag / note. Anyone signed in (including view-only relatives) can agree, leave a clue, or suggest another name.
-- Editors and admin can upload, tag faces, and mark photos identified. The uploader or admin can delete a photo;
-- the author or admin can delete a note.

create table if not exists family_tree.unknown_photos (
  id bigserial primary key,
  data_url text not null,
  photo_hash text generated always as (md5(data_url)) stored,
  caption text,
  hint text,
  photo_date text,
  uploaded_by text not null,
  uploaded_at timestamptz not null default now(),
  status text not null default 'unknown' check (status in ('unknown', 'identified'))
);
create index if not exists unknown_photos_hash_idx on family_tree.unknown_photos (photo_hash);
create index if not exists unknown_photos_status_idx on family_tree.unknown_photos (status, uploaded_at desc);
alter table family_tree.unknown_photos enable row level security;
revoke all on family_tree.unknown_photos from public, anon, authenticated;

create table if not exists family_tree.unknown_photo_notes (
  id bigserial primary key,
  unknown_photo_id bigint not null references family_tree.unknown_photos(id) on delete cascade,
  author_name text not null,
  body text not null,
  created_at timestamptz not null default now(),
  kind text not null default 'note' check (kind in ('note', 'suggestion')),
  about_tag_id bigint,
  about_note_id bigint,
  person_id text
);
alter table family_tree.unknown_photo_notes add column if not exists kind text not null default 'note';
alter table family_tree.unknown_photo_notes add column if not exists about_tag_id bigint;
alter table family_tree.unknown_photo_notes add column if not exists about_note_id bigint;
alter table family_tree.unknown_photo_notes add column if not exists person_id text;
create index if not exists unknown_photo_notes_photo_idx on family_tree.unknown_photo_notes (unknown_photo_id, created_at, id);
alter table family_tree.unknown_photo_notes enable row level security;
revoke all on family_tree.unknown_photo_notes from public, anon, authenticated;

create table if not exists family_tree.unknown_photo_votes (
  id bigserial primary key,
  unknown_photo_id bigint not null references family_tree.unknown_photos(id) on delete cascade,
  target_kind text not null check (target_kind in ('tag', 'note')),
  target_id bigint not null,
  voter_name text not null,
  created_at timestamptz not null default now()
);
create unique index if not exists unknown_photo_votes_once_idx on family_tree.unknown_photo_votes (target_kind, target_id, lower(voter_name));
create index if not exists unknown_photo_votes_photo_idx on family_tree.unknown_photo_votes (unknown_photo_id);
alter table family_tree.unknown_photo_votes enable row level security;
revoke all on family_tree.unknown_photo_votes from public, anon, authenticated;

-- Names of everyone who agreed with a face tag / note, oldest first.
create or replace function family_tree.unknown_photo_voters(p_kind text, p_target bigint) returns jsonb
language sql stable set search_path = family_tree, extensions, pg_temp as $$
  select coalesce(jsonb_agg(v.voter_name order by v.created_at, v.id), '[]'::jsonb)
  from family_tree.unknown_photo_votes v where v.target_kind = p_kind and v.target_id = p_target
$$;
revoke all on function family_tree.unknown_photo_voters(text, bigint) from public, anon, authenticated;

create or replace function family_tree.unknown_photo_note_out(n family_tree.unknown_photo_notes, u family_tree.users) returns jsonb
language sql stable set search_path = family_tree, extensions, pg_temp as $$
  select jsonb_build_object(
    'id', n.id, 'unknown_photo_id', n.unknown_photo_id, 'author_name', n.author_name, 'body', n.body,
    'created_at', n.created_at, 'kind', n.kind, 'about_tag_id', n.about_tag_id, 'about_note_id', n.about_note_id,
    'person_id', n.person_id,
    'agreed_by', family_tree.unknown_photo_voters('note', n.id),
    'can_delete', lower(n.author_name) = lower(u.username) or u.role = 'admin')
$$;
revoke all on function family_tree.unknown_photo_note_out(family_tree.unknown_photo_notes, family_tree.users) from public, anon, authenticated;

create or replace function public.list_unknown_photos(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', p.id, 'data_url', p.data_url, 'photo_hash', p.photo_hash,
      'caption', p.caption, 'hint', p.hint, 'photo_date', p.photo_date,
      'uploaded_by', p.uploaded_by, 'uploaded_at', p.uploaded_at, 'status', p.status,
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

create or replace function public.add_unknown_photo(p_token text, p_data_url text, p_caption text, p_hint text, p_photo_date text) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; r family_tree.unknown_photos;
begin
  u := family_tree.require_editor(p_token);
  if p_data_url is null or p_data_url !~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' then
    raise exception 'That does not look like a photo. / To nevypadá jako fotografie.' using errcode = '22023'; end if;
  if length(p_data_url) > 1300000 then
    raise exception 'That photo is too large (about 1.2 MB at most after shrinking). / Fotografie je příliš velká.' using errcode = '22023'; end if;
  if exists (select 1 from family_tree.unknown_photos where photo_hash = md5(p_data_url)) then
    raise exception 'This photo is already in Unknown Photos. / Tato fotografie už je mezi neznámými fotkami.' using errcode = '22023'; end if;
  if (select count(*) from family_tree.unknown_photos) >= 500 then
    raise exception 'Unknown Photos already holds 500 photos.' using errcode = '22023'; end if;
  insert into family_tree.unknown_photos(data_url, caption, hint, photo_date, uploaded_by)
    values (p_data_url,
            nullif(left(btrim(coalesce(p_caption, '')), 200), ''),
            nullif(left(btrim(coalesce(p_hint, '')), 1000), ''),
            nullif(left(btrim(coalesce(p_photo_date, '')), 60), ''),
            u.username)
    returning * into r;
  return jsonb_build_object('id', r.id, 'photo_hash', r.photo_hash, 'status', r.status);
end $$;

-- p_kind: 'note' (a clue) or 'suggestion' (another name for a face tag or an earlier suggestion).
create or replace function public.add_unknown_photo_note(
  p_token text, p_unknown_photo_id bigint, p_body text,
  p_kind text default 'note', p_about_tag_id bigint default null, p_about_note_id bigint default null, p_person_id text default null
) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; n family_tree.unknown_photo_notes; v_body text := btrim(coalesce(p_body, ''));
  v_kind text := coalesce(nullif(btrim(p_kind), ''), 'note'); v_pid text := nullif(btrim(coalesce(p_person_id, '')), '');
  v_hash text;
begin
  u := family_tree.require_user(p_token);
  select photo_hash into v_hash from family_tree.unknown_photos where id = p_unknown_photo_id;
  if v_hash is null then raise exception 'No such photo.' using errcode = 'P0002'; end if;
  if v_kind not in ('note', 'suggestion') then raise exception 'Unknown note kind.' using errcode = '22023'; end if;
  if v_body = '' then raise exception 'Please write something first. / Nejprve prosím něco napište.' using errcode = '22023'; end if;
  if p_about_tag_id is not null and not exists (select 1 from family_tree.photo_tags where id = p_about_tag_id and photo_hash = v_hash) then
    p_about_tag_id := null; end if;
  if p_about_note_id is not null and not exists (select 1 from family_tree.unknown_photo_notes where id = p_about_note_id and unknown_photo_id = p_unknown_photo_id) then
    p_about_note_id := null; end if;
  if v_pid is not null and family_tree.find_in((select data from family_tree.content where key = 'data'), 'people', v_pid) is null then
    v_pid := null; end if;
  if (select count(*) from family_tree.unknown_photo_notes where unknown_photo_id = p_unknown_photo_id) >= 300 then
    raise exception 'This photo already has 300 notes.' using errcode = '22023'; end if;
  insert into family_tree.unknown_photo_notes(unknown_photo_id, author_name, body, kind, about_tag_id, about_note_id, person_id)
    values (p_unknown_photo_id, u.username, left(v_body, 1000), v_kind, p_about_tag_id, p_about_note_id, v_pid)
    returning * into n;
  return family_tree.unknown_photo_note_out(n, u);
end $$;

-- One tap to agree, one tap again to take it back. Any signed-in family member, including view-only accounts.
create or replace function public.toggle_unknown_photo_vote(p_token text, p_unknown_photo_id bigint, p_target_kind text, p_target_id bigint) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; v_hash text; v_on boolean; v_deleted int;
begin
  u := family_tree.require_user(p_token);
  select photo_hash into v_hash from family_tree.unknown_photos where id = p_unknown_photo_id;
  if v_hash is null then raise exception 'No such photo.' using errcode = 'P0002'; end if;
  if p_target_kind = 'tag' then
    if not exists (select 1 from family_tree.photo_tags where id = p_target_id and photo_hash = v_hash) then
      raise exception 'No such face tag.' using errcode = 'P0002'; end if;
  elsif p_target_kind = 'note' then
    if not exists (select 1 from family_tree.unknown_photo_notes where id = p_target_id and unknown_photo_id = p_unknown_photo_id) then
      raise exception 'No such note.' using errcode = 'P0002'; end if;
  else
    raise exception 'Unknown vote target.' using errcode = '22023';
  end if;
  delete from family_tree.unknown_photo_votes
    where target_kind = p_target_kind and target_id = p_target_id and lower(voter_name) = lower(u.username);
  get diagnostics v_deleted = row_count;
  if v_deleted = 0 then
    insert into family_tree.unknown_photo_votes(unknown_photo_id, target_kind, target_id, voter_name)
      values (p_unknown_photo_id, p_target_kind, p_target_id, u.username)
      on conflict do nothing;
    v_on := true;
  else
    v_on := false;
  end if;
  return jsonb_build_object('agreed', v_on, 'target_kind', p_target_kind, 'target_id', p_target_id,
                            'agreed_by', family_tree.unknown_photo_voters(p_target_kind, p_target_id));
end $$;

create or replace function public.set_unknown_photo_status(p_token text, p_unknown_photo_id bigint, p_status text) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_editor(p_token);
  if p_status is null or p_status not in ('unknown', 'identified') then
    raise exception 'Status must be unknown or identified.' using errcode = '22023'; end if;
  update family_tree.unknown_photos set status = p_status where id = p_unknown_photo_id;
  if not found then raise exception 'No such photo.' using errcode = 'P0002'; end if;
  return jsonb_build_object('ok', true, 'id', p_unknown_photo_id, 'status', p_status);
end $$;

create or replace function public.delete_unknown_photo(p_token text, p_unknown_photo_id bigint) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; p family_tree.unknown_photos;
begin
  u := family_tree.require_editor(p_token);
  select * into p from family_tree.unknown_photos where id = p_unknown_photo_id for update;
  if not found then raise exception 'No such photo.' using errcode = 'P0002'; end if;
  if lower(p.uploaded_by) <> lower(u.username) and u.role <> 'admin' then
    raise exception 'Only the person who added this photo (or Keith) can delete it. / Tuto fotografii může smazat jen ten, kdo ji přidal (nebo Keith).' using errcode = '42501'; end if;
  delete from family_tree.unknown_photos where id = p_unknown_photo_id;
  -- Face tags belong to the picture (shared by hash): drop them only if no copy of the picture is left anywhere.
  if not exists (select 1 from family_tree.person_photos where photo_hash = p.photo_hash)
     and not exists (select 1 from family_tree.unknown_photos where photo_hash = p.photo_hash) then
    delete from family_tree.photo_tags where photo_hash = p.photo_hash;
  end if;
  return jsonb_build_object('ok', true, 'id', p_unknown_photo_id);
end $$;

create or replace function public.delete_unknown_photo_note(p_token text, p_note_id bigint) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; n family_tree.unknown_photo_notes;
begin
  u := family_tree.require_user(p_token);
  select * into n from family_tree.unknown_photo_notes where id = p_note_id for update;
  if not found then raise exception 'No such note.' using errcode = 'P0002'; end if;
  if lower(n.author_name) <> lower(u.username) and u.role <> 'admin' then
    raise exception 'Only the person who wrote this (or Keith) can delete it. / Toto může smazat jen ten, kdo to napsal (nebo Keith).' using errcode = '42501'; end if;
  delete from family_tree.unknown_photo_votes where target_kind = 'note' and target_id = p_note_id;
  delete from family_tree.unknown_photo_notes where id = p_note_id;
  return jsonb_build_object('ok', true, 'id', p_note_id);
end $$;

-- Face tags: negative photo ids mean unknown photos (id = -p_photo_id). Otherwise unchanged from 017.
create or replace function public.list_photo_tags(p_token text, p_photo_id bigint) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; v_hash text;
begin
  u := family_tree.require_user(p_token);
  if p_photo_id < 0 then
    select photo_hash into v_hash from family_tree.unknown_photos where id = -p_photo_id;
  else
    select photo_hash into v_hash from family_tree.person_photos where id = p_photo_id;
  end if;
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
  v_hash text; v_data text; v_caption text; v_date text;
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
  if p_photo_id < 0 then
    -- Unknown photo: same picture, same hash, so tagging a face can copy it onto that person's profile.
    select photo_hash, data_url, caption, photo_date into v_hash, v_data, v_caption, v_date
      from family_tree.unknown_photos where id = -p_photo_id;
  else
    select photo_hash, data_url, caption, photo_date into v_hash, v_data, v_caption, v_date
      from family_tree.person_photos where id = p_photo_id;
    if v_hash is null then
      -- Fallback: a photo that only exists in Unknown Photos but was addressed by its own id.
      select photo_hash, data_url, caption, photo_date into v_hash, v_data, v_caption, v_date
        from family_tree.unknown_photos up where up.id = p_photo_id
          and not exists (select 1 from family_tree.person_photos pp where pp.id = p_photo_id);
    end if;
  end if;
  if v_hash is null then raise exception 'No such photo.' using errcode = 'P0002'; end if;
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
  if (select count(*) from family_tree.photo_tags where photo_hash = v_hash) >= 100 then
    raise exception 'This photo already has 100 face tags.' using errcode = '22023'; end if;
  if v_pid is not null and exists (select 1 from family_tree.photo_tags where photo_hash = v_hash and person_id = v_pid) then
    raise exception 'This person is already tagged on this photo. / Tato osoba je už na této fotografii označena.' using errcode = '22023'; end if;

  insert into family_tree.photo_tags(photo_hash, person_id, label, x, y, w, h, created_by)
    values (v_hash, v_pid, v_label, vx, vy, vw, vh, u.username)
    returning * into t;

  if v_pid is not null and coalesce(p_link_to_person, true) then
    select id into v_linked_id from family_tree.person_photos
      where person_id = v_pid and photo_hash = v_hash order by id limit 1;
    if v_linked_id is null then
      if (select count(*) from family_tree.person_photos where person_id = v_pid) >= 40 then
        raise exception 'This person already has 40 photos.' using errcode = '22023'; end if;
      v_focus := family_tree.focus_from_tag_box(v_data, vx, vy, vw, vh);
      v_primary := coalesce(p_set_primary, false);
      if v_primary then
        update family_tree.person_photos set is_primary = false where person_id = v_pid and is_primary;
      end if;
      insert into family_tree.person_photos(person_id, caption, photo_date, data_url, uploaded_by, focus, is_primary)
        values (v_pid, v_caption, v_date, v_data, u.username, v_focus, v_primary)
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

revoke execute on function
  public.list_unknown_photos(text),
  public.add_unknown_photo(text, text, text, text, text),
  public.add_unknown_photo_note(text, bigint, text, text, bigint, bigint, text),
  public.toggle_unknown_photo_vote(text, bigint, text, bigint),
  public.set_unknown_photo_status(text, bigint, text),
  public.delete_unknown_photo(text, bigint),
  public.delete_unknown_photo_note(text, bigint),
  public.list_photo_tags(text, bigint),
  public.add_photo_tag(text, bigint, text, text, numeric, numeric, numeric, numeric, boolean, boolean)
from public;
grant execute on function
  public.list_unknown_photos(text),
  public.add_unknown_photo(text, text, text, text, text),
  public.add_unknown_photo_note(text, bigint, text, text, bigint, bigint, text),
  public.toggle_unknown_photo_vote(text, bigint, text, bigint),
  public.set_unknown_photo_status(text, bigint, text),
  public.delete_unknown_photo(text, bigint),
  public.delete_unknown_photo_note(text, bigint),
  public.list_photo_tags(text, bigint),
  public.add_photo_tag(text, bigint, text, text, numeric, numeric, numeric, numeric, boolean, boolean)
to anon, authenticated;

notify pgrst, 'reload schema';
