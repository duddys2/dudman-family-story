-- Photos: image bytes in family_tree.photos (token-gated, like scans); metadata (caption, date, source, linked people,
-- markers/name boxes) lives in content 'data' -> 'photos' so it is part of the normal dataset, edit log and undo.

create table if not exists family_tree.photos (
  id text primary key,
  mime text not null,
  b64 text not null,
  thumb_b64 text not null,
  updated_at timestamptz not null default now()
);
alter table family_tree.photos enable row level security;
revoke all on family_tree.photos from public, anon, authenticated;

create or replace function public.get_photo(p_token text, p_id text, p_thumb boolean default false) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; r family_tree.photos;
begin
  u := family_tree.require_user(p_token);
  select * into r from family_tree.photos where id = p_id;
  if not found then raise exception 'no such photo' using errcode = 'P0002'; end if;
  return jsonb_build_object('id', r.id, 'mime', 'image/jpeg', 'b64', case when p_thumb then r.thumb_b64 else r.b64 end);
end $$;

create or replace function public.admin_put_photo(p_secret text, p_id text, p_mime text, p_b64 text, p_thumb_b64 text) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
begin
  perform family_tree.check_admin(p_secret);
  if p_id is null or p_id !~ '^[A-Za-z0-9_-]{1,40}$' then raise exception 'bad photo id' using errcode = '22023'; end if;
  insert into family_tree.photos(id, mime, b64, thumb_b64, updated_at) values (p_id, p_mime, p_b64, p_thumb_b64, now())
  on conflict (id) do update set mime = excluded.mime, b64 = excluded.b64, thumb_b64 = excluded.thumb_b64, updated_at = now();
  return jsonb_build_object('ok', true, 'id', p_id, 'bytes', length(p_b64));
end $$;

create or replace function public.admin_delete_photo(p_secret text, p_id text) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
begin
  perform family_tree.check_admin(p_secret);
  delete from family_tree.photos where id = p_id;
  return jsonb_build_object('ok', true);
end $$;

-- Metadata import: upserts photo records into data.photos and logs ONE undoable entry (username 'Import').
create or replace function public.admin_apply_photos(p_secret text, p_label text, p_photos jsonb) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare d jsonb; k text; v jsonb; oldp jsonb := '{}'::jsonb; rid bigint;
begin
  perform family_tree.check_admin(p_secret);
  select data into d from family_tree.content where key = 'data' for update;
  if jsonb_typeof(d->'photos') is distinct from 'array' then d := jsonb_set(d, '{photos}', '[]'::jsonb); end if;
  for k, v in select * from jsonb_each(coalesce(p_photos, '{}'::jsonb)) loop
    oldp := oldp || jsonb_build_object(k, coalesce(family_tree.find_in(d, 'photos', k), 'null'::jsonb));
  end loop;
  insert into family_tree.edit_log(username, kind, label, old_value, new_value, summary)
    values ('Import', 'add', p_label,
      jsonb_build_object('people', '{}'::jsonb, 'families', '{}'::jsonb, 'photos', oldp),
      jsonb_build_object('people', '{}'::jsonb, 'families', '{}'::jsonb, 'photos', coalesce(p_photos, '{}'::jsonb)),
      p_label) returning id into rid;
  for k, v in select * from jsonb_each(coalesce(p_photos, '{}'::jsonb)) loop d := family_tree.upsert_in(d, 'photos', k, v); end loop;
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'log_id', rid);
end $$;
revoke execute on function public.admin_put_photo(text,text,text,text,text), public.admin_delete_photo(text,text), public.admin_apply_photos(text,text,jsonb) from public;
grant execute on function public.admin_put_photo(text,text,text,text,text), public.admin_delete_photo(text,text), public.admin_apply_photos(text,text,jsonb) to anon, authenticated;
revoke execute on function public.get_photo(text,text,boolean) from public;
grant execute on function public.get_photo(text,text,boolean) to anon, authenticated;

-- In-app editing of a photo's name boxes (markers) and "who is in it" note. Same path as edit_person: token -> user -> edit_log.
create or replace function public.edit_photo(p_token text, p_id text, p_changes jsonb) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users; d jsonb; ph jsonb; oldv jsonb; newv jsonb; m jsonb; nm jsonb := '[]'::jsonb; ids text[] := '{}'; mid text; nm_txt text; pid text;
  x numeric; y numeric; w numeric; o jsonb; summ text := ''; added int := 0; named int := 0; removed int := 0; who text; cap text;
begin
  u := family_tree.require_user(p_token);
  select data into d from family_tree.content where key = 'data' for update;
  ph := family_tree.find_in(d, 'photos', p_id);
  if ph is null then raise exception 'No such photo.' using errcode = '22023'; end if;
  if p_changes is null or jsonb_typeof(p_changes) <> 'object' then raise exception 'Nothing to save.' using errcode = '22023'; end if;
  if exists (select 1 from jsonb_object_keys(p_changes) k where k not in ('markers', 'who')) then raise exception 'Unknown field.' using errcode = '22023'; end if;
  oldv := jsonb_build_object('markers', coalesce(ph->'markers', '[]'::jsonb), 'who', coalesce(ph->'who', 'null'::jsonb));
  newv := oldv;
  if p_changes ? 'markers' then
    if jsonb_typeof(p_changes->'markers') <> 'array' then raise exception 'Markers must be a list.' using errcode = '22023'; end if;
    if jsonb_array_length(p_changes->'markers') > 60 then raise exception 'Too many name boxes on one photo (at most 60).' using errcode = '22023'; end if;
    for m in select * from jsonb_array_elements(p_changes->'markers') loop
      if jsonb_typeof(m) <> 'object' then raise exception 'Bad marker.' using errcode = '22023'; end if;
      mid := m->>'id';
      if mid is null or mid !~ '^[A-Za-z0-9_-]{1,24}$' or mid = any(ids) then raise exception 'Bad marker id.' using errcode = '22023'; end if;
      ids := ids || mid;
      if jsonb_typeof(m->'x') <> 'number' or jsonb_typeof(m->'y') <> 'number' then raise exception 'Bad marker position.' using errcode = '22023'; end if;
      x := (m->>'x')::numeric; y := (m->>'y')::numeric;
      if x < 0 or x > 100 or y < 0 or y > 100 then raise exception 'Bad marker position.' using errcode = '22023'; end if;
      nm_txt := family_tree.clean_text(case when jsonb_typeof(m->'name') = 'string' then m->>'name' end, 'Name', 80);
      pid := case when jsonb_typeof(m->'pid') = 'string' then m->>'pid' end;
      if pid is not null and pid !~ '^P[0-9]{1,6}$' then raise exception 'Bad person id.' using errcode = '22023'; end if;
      o := jsonb_build_object('id', mid, 'x', round(x, 2), 'y', round(y, 2));
      if nm_txt is not null then o := o || jsonb_build_object('name', nm_txt); end if;
      if pid is not null and nm_txt is not null then o := o || jsonb_build_object('pid', pid); end if;
      nm := nm || jsonb_build_array(o);
    end loop;
    newv := jsonb_set(newv, '{markers}', nm);
  end if;
  if p_changes ? 'who' then
    who := family_tree.clean_text(case when jsonb_typeof(p_changes->'who') = 'string' then p_changes->>'who' end, 'Who is in this photo', 300);
    newv := jsonb_set(newv, '{who}', case when who is null then 'null'::jsonb else to_jsonb(who) end);
  end if;
  if newv = oldv then return jsonb_build_object('ok', true, 'changed', 0); end if;
  -- human summary for the Edit history
  cap := coalesce(ph->>'caption', ph->>'context', p_id);
  for m in select * from jsonb_array_elements(newv->'markers') loop
    o := (select e from jsonb_array_elements(oldv->'markers') e where e->>'id' = m->>'id' limit 1);
    if o is null then added := added + 1; end if;
    if coalesce(m->>'name', '') <> coalesce(o->>'name', '') and m ? 'name' then
      named := named + 1;
      summ := summ || case when summ = '' then '' else '; ' end || chr(8220) || (m->>'name') || '' || chr(8221) || '' ||
              case when o is not null and o ? 'name' then ' (was ' || chr(8220) || '' || (o->>'name') || '' || chr(8221) || ')' else '' end;
    end if;
  end loop;
  removed := (select count(*) from jsonb_array_elements(oldv->'markers') e where not exists (select 1 from jsonb_array_elements(newv->'markers') f where f->>'id' = e->>'id'));
  summ := 'Photo ' || chr(8220) || '' || left(cap, 60) || '' || chr(8221) || ': ' ||
    concat_ws('; ',
      case when named > 0 then 'named ' || summ end,
      case when added > 0 then added || ' name box' || case when added > 1 then 'es' else '' end || ' added' end,
      case when removed > 0 then removed || ' name box' || case when removed > 1 then 'es' else '' end || ' removed' end,
      case when newv->'who' is distinct from oldv->'who' then 'who: ' || coalesce(chr(8220) || (newv->>'who') || '' || chr(8221) || '', '(cleared)') end);
  insert into family_tree.edit_log(username, kind, label, field, old_value, new_value, summary)
    values (u.username, 'field', cap, 'photo:' || p_id, oldv, newv, summ);
  ph := ph || newv;
  if newv->'who' = 'null'::jsonb then ph := ph - 'who'; end if;
  update family_tree.content set data = family_tree.upsert_in(d, 'photos', p_id, ph), updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'changed', 1, 'by', u.username);
end $$;
revoke execute on function public.edit_photo(text,text,jsonb) from public;
grant execute on function public.edit_photo(text,text,jsonb) to anon, authenticated;


-- undo_edit: now also understands photo edits (field 'photo:<id>') and photo imports ('add' with new_value.photos)
create or replace function public.undo_edit(p_token text, p_log_id bigint) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; d jsonb; r family_tree.edit_log; p jsonb; pid text; k text; v jsonb; cur jsonb;
begin
  u := family_tree.require_user(p_token);
  select data into d from family_tree.content where key = 'data' for update;
  select * into r from family_tree.edit_log where id = p_log_id for update;
  if not found then raise exception 'No such change.' using errcode = '22023'; end if;
  if r.undone_at is not null then raise exception 'That change has already been undone.' using errcode = '22023'; end if;
  if r.kind = 'undo' then raise exception 'An undo cannot be undone; just make the edit again.' using errcode = '22023'; end if;
  if r.kind = 'field' and r.field like 'photo:%' then
    pid := substr(r.field, 7);
    p := family_tree.find_in(d, 'photos', pid);
    if p is null then raise exception 'That photo no longer exists.' using errcode = '22023'; end if;
    cur := jsonb_build_object('markers', coalesce(p->'markers', '[]'::jsonb), 'who', coalesce(p->'who', 'null'::jsonb));
    if cur <> r.new_value then raise exception 'This photo has been changed again since. Undo the newer change first.' using errcode = '22023'; end if;
    p := p || r.old_value;
    if p->'who' = 'null'::jsonb then p := p - 'who'; end if;
    d := family_tree.upsert_in(d, 'photos', pid, p);
  elsif r.kind = 'field' then
    p := family_tree.find_in(d, 'people', r.person_id);
    if p is null then raise exception 'That person no longer exists. Undo their deletion first.' using errcode = '22023'; end if;
    if family_tree.pget(p, r.field) <> r.new_value then
      raise exception 'This value has been changed again since. Undo the newer change first.' using errcode = '22023';
    end if;
    p := family_tree.pset(p, r.field, r.old_value);
    if r.field <> 'conflicts' then
      if r.old_corr is null then p := jsonb_set(p, '{corrections}', coalesce(p->'corrections', '{}'::jsonb) - r.field);
      else p := jsonb_set(p, '{corrections}', coalesce(p->'corrections', '{}'::jsonb) || jsonb_build_object(r.field, r.old_corr)); end if;
    end if;
    p := family_tree.fix_person(p);
    d := family_tree.upsert_in(d, 'people', r.person_id, p);
  else
    if not family_tree.state_matches(d, r.new_value->'people', r.new_value->'families') then
      raise exception 'Later changes depend on this one. Undo the newer changes first.' using errcode = '22023';
    end if;
    for k, v in select * from jsonb_each(coalesce(r.new_value->'photos', '{}'::jsonb)) loop
      if coalesce(family_tree.find_in(d, 'photos', k), 'null'::jsonb) <> v then
        raise exception 'Later changes depend on this one. Undo the newer changes first.' using errcode = '22023';
      end if;
    end loop;
    d := family_tree.apply_state(d, r.old_value->'people', r.old_value->'families');
    if r.new_value ? 'photos' then
      for k, v in select * from jsonb_each(coalesce(r.old_value->'photos', '{}'::jsonb)) loop d := family_tree.upsert_in(d, 'photos', k, v); end loop;
    end if;
  end if;
  update family_tree.edit_log set undone_at = now(), undone_by = u.username where id = r.id;
  insert into family_tree.edit_log(username, kind, person_id, label, field, old_value, new_value, ref_id, summary)
    values (u.username, 'undo', r.person_id, r.label, r.field, r.new_value, r.old_value, r.id, 'Undid change #' || r.id);
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'person_id', r.person_id);
end $$;
revoke execute on function public.undo_edit(text, bigint) from public;
grant execute on function public.undo_edit(text, bigint) to anon, authenticated;
