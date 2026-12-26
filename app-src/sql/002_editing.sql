-- In-app editing for the Dudman Family Story (schema family_tree, RPCs in public).
-- Applied to Supabase project kjpfffpjdenkkitijbsc on 2026-12-09.

create table if not exists family_tree.edit_log (
  id bigserial primary key,
  ts timestamptz not null default now(),
  username text not null,
  kind text not null check (kind in ('field','add','delete','undo')),
  person_id text,
  label text,
  field text,
  old_value jsonb,
  new_value jsonb,
  old_corr jsonb,
  group_id uuid not null default gen_random_uuid(),
  resolves_question boolean not null default false,
  summary text,
  ref_id bigint,
  undone_at timestamptz,
  undone_by text
);
create index if not exists edit_log_person_idx on family_tree.edit_log(person_id, id desc);

create table if not exists family_tree.question_notes (
  k text primary key,
  done boolean not null default false,
  note text not null default '',
  updated_by text not null,
  updated_at timestamptz not null default now()
);
alter table family_tree.edit_log enable row level security;
alter table family_tree.question_notes enable row level security;
revoke all on family_tree.edit_log, family_tree.question_notes from public, anon, authenticated;
revoke all on sequence family_tree.edit_log_id_seq from public, anon, authenticated;

-- ---------- internal helpers (not callable from the API) ----------
create or replace function family_tree.require_user(p_token text) returns family_tree.users
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.user_for_token(p_token);
  if u.id is null or u.must_change then raise exception 'not authorized' using errcode = '42501'; end if;
  return u;
end $$;

create or replace function family_tree.clean_text(p text, p_label text, p_max int, p_multiline boolean default false) returns text
language plpgsql immutable set search_path = family_tree, pg_temp as $$
declare t text := btrim(coalesce(p, ''));
begin
  if p_multiline then
    t := replace(t, E'\r\n', E'\n'); t := replace(t, E'\r', E'\n');
  else
    t := regexp_replace(t, '\s+', ' ', 'g');
  end if;
  if length(t) > p_max then raise exception '% is too long (at most % characters).', p_label, p_max using errcode = '22023'; end if;
  if t ~ (case when p_multiline then '[\x01-\x08\x0b\x0c\x0e-\x1f\x7f<>]' else '[\x01-\x1f\x7f<>]' end) then
    raise exception '% contains a character that is not allowed (< or > or a control character).', p_label using errcode = '22023';
  end if;
  if t = '' then return null; end if;
  return t;
end $$;

create or replace function family_tree.valid_date(t text) returns boolean
language plpgsql immutable set search_path = family_tree, pg_temp as $$
declare m text[];
begin
  m := regexp_match(t, '^(\d{1,2})[./ ]+(\d{1,2})[./ ]+(\d{2}|\d{4}) *\??$');
  if m is not null then return m[1]::int between 1 and 31 and m[2]::int between 1 and 12; end if;
  m := regexp_match(t, '^(\d{1,2})[./ ]+(\d{4}) *\??$');
  if m is not null then return m[1]::int between 1 and 12 and m[2]::int between 1000 and 2100; end if;
  m := regexp_match(t, '^(\d{4}) *\??$');
  if m is not null then return m[1]::int between 1000 and 2100; end if;
  m := regexp_match(t, '^(\d{1,2})[./ ]+(\d{1,2})[./ ]* *\??$');
  if m is not null then return m[1]::int between 1 and 31 and m[2]::int between 1 and 12; end if;
  return false;
end $$;

create or replace function family_tree.pget(p jsonb, f text) returns jsonb
language sql immutable as $$ select coalesce(p #> string_to_array(f, '.'), 'null'::jsonb) $$;

create or replace function family_tree.pset(p jsonb, f text, v jsonb) returns jsonb
language plpgsql immutable as $$
declare parts text[] := string_to_array(f, '.');
begin
  if array_length(parts, 1) = 2 then
    return jsonb_set(p, array[parts[1]],
      coalesce(case when jsonb_typeof(p->parts[1]) = 'object' then p->parts[1] end, '{}'::jsonb) || jsonb_build_object(parts[2], v), true);
  end if;
  return jsonb_set(p, array[f], v, true);
end $$;

create or replace function family_tree.find_in(d jsonb, arr text, k text) returns jsonb
language sql immutable as $$ select e from jsonb_array_elements(d->arr) e where e->>'id' = k limit 1 $$;

create or replace function family_tree.upsert_in(d jsonb, arr text, k text, v jsonb) returns jsonb
language plpgsql immutable as $$
begin
  if v is null or v = 'null'::jsonb then
    return jsonb_set(d, array[arr], coalesce((select jsonb_agg(e order by o) from jsonb_array_elements(d->arr) with ordinality t(e, o) where e->>'id' <> k), '[]'::jsonb));
  elsif exists (select 1 from jsonb_array_elements(d->arr) e where e->>'id' = k) then
    return jsonb_set(d, array[arr], (select jsonb_agg(case when e->>'id' = k then v else e end order by o) from jsonb_array_elements(d->arr) with ordinality t(e, o)));
  else
    return jsonb_set(d, array[arr], (d->arr) || jsonb_build_array(v));
  end if;
end $$;

create or replace function family_tree.apply_state(d jsonb, ppl jsonb, fams jsonb) returns jsonb
language plpgsql immutable as $$
declare k text; v jsonb;
begin
  for k, v in select * from jsonb_each(coalesce(ppl, '{}'::jsonb)) loop d := family_tree.upsert_in(d, 'people', k, v); end loop;
  for k, v in select * from jsonb_each(coalesce(fams, '{}'::jsonb)) loop d := family_tree.upsert_in(d, 'families', k, v); end loop;
  return d;
end $$;

create or replace function family_tree.state_matches(d jsonb, ppl jsonb, fams jsonb) returns boolean
language plpgsql immutable as $$
declare k text; v jsonb;
begin
  for k, v in select * from jsonb_each(coalesce(ppl, '{}'::jsonb)) loop
    if coalesce(family_tree.find_in(d, 'people', k), 'null'::jsonb) <> v then return false; end if;
  end loop;
  for k, v in select * from jsonb_each(coalesce(fams, '{}'::jsonb)) loop
    if coalesce(family_tree.find_in(d, 'families', k), 'null'::jsonb) <> v then return false; end if;
  end loop;
  return true;
end $$;

-- keeps "sources" in step with the per-field "corrections" map
create or replace function family_tree.fix_person(p jsonb) returns jsonb
language plpgsql immutable as $$
declare base jsonb; names jsonb;
begin
  base := coalesce((select jsonb_agg(s) from jsonb_array_elements(coalesce(p->'sources', '[]'::jsonb)) s where (s #>> '{}') !~ '^Corrected by '), '[]'::jsonb);
  names := coalesce((select jsonb_agg('Corrected by ' || n order by n) from (select distinct v->>'by' n from jsonb_each(coalesce(p->'corrections', '{}'::jsonb)) e(k, v)) x), '[]'::jsonb);
  p := jsonb_set(p, '{sources}', base || names);
  if p->'corrections' = '{}'::jsonb then p := p - 'corrections'; end if;
  return p;
end $$;

create or replace function family_tree.person_input(p_in jsonb, p_require_given boolean) returns jsonb
language plpgsql immutable set search_path = family_tree, pg_temp as $$
-- validates the editable fields of a person, returns {field-path: json value} for the fields present
declare
  fieldmap constant jsonb := '{"given":"given","middle":"middle","surname":"surname","maidenName":"maidenName","gender":"gender","birthDate":"birth.date","birthPlace":"birth.place","deathDate":"death.date","deathPlace":"death.place","notes":"notes"}';
  k text; t text; out jsonb := '{}'::jsonb;
begin
  if p_in is null or jsonb_typeof(p_in) <> 'object' then raise exception 'Nothing to save.' using errcode = '22023'; end if;
  for k in select jsonb_object_keys(p_in) loop
    if not (fieldmap ? k) then raise exception 'Unknown field: %', k using errcode = '22023'; end if;
    t := case when jsonb_typeof(p_in->k) = 'string' then p_in->>k else null end;
    if k = 'given' then
      t := family_tree.clean_text(t, 'Given name', 60);
      if t is null then raise exception 'The given name cannot be empty.' using errcode = '22023'; end if;
    elsif k = 'middle' then t := family_tree.clean_text(t, 'Middle name(s)', 80);
    elsif k in ('surname', 'maidenName') then t := family_tree.clean_text(t, case k when 'surname' then 'Surname' else 'Maiden name' end, 60);
    elsif k = 'gender' then
      t := nullif(btrim(coalesce(t, '')), '');
      if t is not null and t not in ('M', 'F') then raise exception 'Gender must be male, female or not recorded.' using errcode = '22023'; end if;
    elsif k in ('birthDate', 'deathDate') then
      t := family_tree.clean_text(t, case k when 'birthDate' then 'Birth date' else 'Death date' end, 30);
      if t is not null and not family_tree.valid_date(t) then
        raise exception 'The % is not in a form the app can read. Use day.month.year (e.g. 28.4.1910), month.year, or just a year; add ? if unsure.', case k when 'birthDate' then 'birth date' else 'death date' end using errcode = '22023';
      end if;
    elsif k in ('birthPlace', 'deathPlace') then t := family_tree.clean_text(t, 'Place', 120);
    elsif k = 'notes' then t := family_tree.clean_text(t, 'Notes', 4000, true);
    end if;
    out := out || jsonb_build_object(fieldmap->>k, case when t is null then 'null'::jsonb else to_jsonb(t) end);
  end loop;
  return out;
end $$;

create or replace function family_tree.log_name(p jsonb) returns text
language sql immutable as $$ select coalesce(nullif(concat_ws(' ', p->>'given', p->>'middle', p->>'surname'), ''), '(unnamed)') $$;

revoke execute on function
  family_tree.require_user(text), family_tree.clean_text(text, text, int, boolean), family_tree.valid_date(text),
  family_tree.pget(jsonb, text), family_tree.pset(jsonb, text, jsonb), family_tree.find_in(jsonb, text, text),
  family_tree.upsert_in(jsonb, text, text, jsonb), family_tree.apply_state(jsonb, jsonb, jsonb),
  family_tree.state_matches(jsonb, jsonb, jsonb), family_tree.fix_person(jsonb),
  family_tree.person_input(jsonb, boolean), family_tree.log_name(jsonb)
  from public, anon, authenticated;

-- ---------- public RPCs ----------
create or replace function public.edit_person(p_token text, p_id text, p_changes jsonb, p_resolves boolean default false) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users; d jsonb; p jsonb; chg jsonb; fld text; newv jsonb; oldv jsonb; n int := 0;
  gid uuid := gen_random_uuid(); nowiso text := to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"');
begin
  u := family_tree.require_user(p_token);
  select data into d from family_tree.content where key = 'data' for update;
  p := family_tree.find_in(d, 'people', p_id);
  if p is null then raise exception 'No such person.' using errcode = '22023'; end if;
  chg := family_tree.person_input(p_changes, false);
  for fld, newv in select * from jsonb_each(chg) loop
    oldv := family_tree.pget(p, fld);
    if jsonb_typeof(oldv) = 'string' and btrim(oldv #>> '{}') = '' then oldv := 'null'::jsonb; end if;
    if newv <> oldv then
      insert into family_tree.edit_log(username, kind, person_id, field, old_value, new_value, old_corr, group_id)
        values (u.username, 'field', p_id, fld, oldv, newv, p->'corrections'->fld, gid);
      p := family_tree.pset(p, fld, newv);
      p := jsonb_set(p, '{corrections}', coalesce(p->'corrections', '{}'::jsonb) || jsonb_build_object(fld, jsonb_build_object('by', u.username, 'at', nowiso)));
      n := n + 1;
    end if;
  end loop;
  if coalesce(p_resolves, false) and jsonb_typeof(p->'conflicts') = 'array' and jsonb_array_length(p->'conflicts') > 0 then
    insert into family_tree.edit_log(username, kind, person_id, field, old_value, new_value, group_id, resolves_question)
      values (u.username, 'field', p_id, 'conflicts', p->'conflicts', '[]'::jsonb, gid, true);
    p := jsonb_set(p, '{conflicts}', '[]'::jsonb);
    n := n + 1;
  end if;
  if n = 0 then return jsonb_build_object('ok', true, 'changed', 0); end if;
  p := family_tree.fix_person(p);
  update family_tree.edit_log set label = family_tree.log_name(p) where group_id = gid;
  update family_tree.content set data = family_tree.upsert_in(d, 'people', p_id, p), updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'changed', n);
end $$;

create or replace function public.add_person(p_token text, p_person jsonb, p_link jsonb) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users; d jsonb; chg jsonb; fld text; v jsonb; np jsonb; nid text; fid text; typ text; tid text; tp jsonb;
  fam jsonb; oldfam jsonb; ppl_old jsonb := '{}'::jsonb; ppl_new jsonb; fams_old jsonb := '{}'::jsonb; fams_new jsonb := '{}'::jsonb;
  nowiso text := to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'); lbl text; rid bigint;
begin
  u := family_tree.require_user(p_token);
  select data into d from family_tree.content where key = 'data' for update;
  chg := family_tree.person_input(p_person, true);
  if not (chg ? 'given') or chg->'given' = 'null'::jsonb then raise exception 'The given name cannot be empty.' using errcode = '22023'; end if;
  typ := p_link->>'type'; tid := p_link->>'to';
  if typ not in ('child', 'parent', 'spouse') then raise exception 'Choose how the new person is related.' using errcode = '22023'; end if;
  tp := family_tree.find_in(d, 'people', tid);
  if tp is null then raise exception 'No such person to link to.' using errcode = '22023'; end if;
  select 'P' || lpad((coalesce(max(substring(e->>'id' from 2)::int), 0) + 1)::text, 3, '0') into nid
    from jsonb_array_elements(d->'people') e where e->>'id' ~ '^P\d+$';
  np := jsonb_build_object('id', nid, 'given', null, 'middle', null, 'surname', null, 'maidenName', null, 'gender', null,
    'birth', jsonb_build_object('date', null, 'place', null), 'death', jsonb_build_object('date', null, 'place', null),
    'notes', null, 'sources', jsonb_build_array('Added by ' || u.username), 'addedBy', jsonb_build_object('by', u.username, 'at', nowiso));
  for fld, v in select * from jsonb_each(chg) loop np := family_tree.pset(np, fld, v); end loop;
  if typ = 'spouse' then
    select 'F' || lpad((coalesce(max(substring(e->>'id' from 2)::int), 0) + 1)::text, 3, '0') into fid
      from jsonb_array_elements(d->'families') e where e->>'id' ~ '^F\d+$';
    fams_old := jsonb_build_object(fid, 'null'::jsonb);
    fams_new := jsonb_build_object(fid, jsonb_build_object('id', fid, 'partners', jsonb_build_array(tid, nid), 'marriage', jsonb_build_object('date', null, 'place', null), 'children', '[]'::jsonb, 'sources', jsonb_build_array('Added by ' || u.username), 'confidence', null, 'notes', null));
  elsif typ = 'child' then
    fid := nullif(p_link->>'family', '');
    if fid is not null then
      oldfam := family_tree.find_in(d, 'families', fid);
      if oldfam is null or not (oldfam->'partners' ? tid) then raise exception 'That family does not include the chosen parent.' using errcode = '22023'; end if;
    else
      select e->>'id' into fid from jsonb_array_elements(d->'families') e where e->'partners' ? tid order by e->>'id' limit 1;
      if fid is not null then oldfam := family_tree.find_in(d, 'families', fid); end if;
    end if;
    if oldfam is not null then
      fams_old := jsonb_build_object(fid, oldfam);
      fams_new := jsonb_build_object(fid, jsonb_set(oldfam, '{children}', (oldfam->'children') || to_jsonb(nid)));
    else
      select 'F' || lpad((coalesce(max(substring(e->>'id' from 2)::int), 0) + 1)::text, 3, '0') into fid
        from jsonb_array_elements(d->'families') e where e->>'id' ~ '^F\d+$';
      fams_old := jsonb_build_object(fid, 'null'::jsonb);
      fams_new := jsonb_build_object(fid, jsonb_build_object('id', fid, 'partners', jsonb_build_array(tid), 'marriage', jsonb_build_object('date', null, 'place', null), 'children', jsonb_build_array(nid), 'sources', jsonb_build_array('Added by ' || u.username), 'confidence', null, 'notes', null));
    end if;
  else -- parent
    select e->>'id' into fid from jsonb_array_elements(d->'families') e where e->'children' ? tid order by e->>'id' limit 1;
    if fid is not null then
      oldfam := family_tree.find_in(d, 'families', fid);
      if jsonb_array_length(oldfam->'partners') >= 2 then raise exception 'That person already has two parents in the tree.' using errcode = '22023'; end if;
      fams_old := jsonb_build_object(fid, oldfam);
      fams_new := jsonb_build_object(fid, jsonb_set(oldfam, '{partners}', (oldfam->'partners') || to_jsonb(nid)));
    else
      select 'F' || lpad((coalesce(max(substring(e->>'id' from 2)::int), 0) + 1)::text, 3, '0') into fid
        from jsonb_array_elements(d->'families') e where e->>'id' ~ '^F\d+$';
      fams_old := jsonb_build_object(fid, 'null'::jsonb);
      fams_new := jsonb_build_object(fid, jsonb_build_object('id', fid, 'partners', jsonb_build_array(nid), 'marriage', jsonb_build_object('date', null, 'place', null), 'children', jsonb_build_array(tid), 'sources', jsonb_build_array('Added by ' || u.username), 'confidence', null, 'notes', null));
    end if;
  end if;
  lbl := family_tree.log_name(np);
  insert into family_tree.edit_log(username, kind, person_id, label, old_value, new_value, summary)
    values (u.username, 'add', nid, lbl,
      jsonb_build_object('people', jsonb_build_object(nid, 'null'::jsonb), 'families', fams_old),
      jsonb_build_object('people', jsonb_build_object(nid, np), 'families', fams_new),
      'Added ' || lbl || ' as ' || case typ when 'child' then 'a child of ' when 'parent' then 'a parent of ' else 'a partner of ' end || family_tree.log_name(tp))
    returning id into rid;
  d := family_tree.apply_state(d, jsonb_build_object(nid, np), fams_new);
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'id', nid, 'log_id', rid);
end $$;

create or replace function public.delete_person(p_token text, p_id text, p_confirm boolean default false) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users; d jsonb; p jsonb; f jsonb; nf jsonb; fams_old jsonb := '{}'::jsonb; fams_new jsonb := '{}'::jsonb;
  prot jsonb; lbl text; parts jsonb; kids jsonb;
begin
  u := family_tree.require_user(p_token);
  if not coalesce(p_confirm, false) then raise exception 'Deleting needs confirmation.' using errcode = '22023'; end if;
  select data into d from family_tree.content where key = 'data' for update;
  p := family_tree.find_in(d, 'people', p_id);
  if p is null then raise exception 'No such person.' using errcode = '22023'; end if;
  select data into prot from family_tree.content where key = 'config';
  if coalesce(prot->'protected', '[]'::jsonb) ? p_id then
    raise exception 'This person anchors a branch of the tree and cannot be deleted. Edit the details instead.' using errcode = '22023';
  end if;
  for f in select e from jsonb_array_elements(d->'families') e where e->'partners' ? p_id or e->'children' ? p_id loop
    parts := coalesce((select jsonb_agg(x) from jsonb_array_elements(f->'partners') x where (x #>> '{}') <> p_id), '[]'::jsonb);
    kids := coalesce((select jsonb_agg(x) from jsonb_array_elements(f->'children') x where (x #>> '{}') <> p_id), '[]'::jsonb);
    fams_old := fams_old || jsonb_build_object(f->>'id', f);
    if jsonb_array_length(parts) = 0 or (jsonb_array_length(parts) = 1 and jsonb_array_length(kids) = 0) then
      fams_new := fams_new || jsonb_build_object(f->>'id', 'null'::jsonb);
    else
      fams_new := fams_new || jsonb_build_object(f->>'id', jsonb_set(jsonb_set(f, '{partners}', parts), '{children}', kids));
    end if;
  end loop;
  lbl := family_tree.log_name(p);
  insert into family_tree.edit_log(username, kind, person_id, label, old_value, new_value, summary)
    values (u.username, 'delete', p_id, lbl,
      jsonb_build_object('people', jsonb_build_object(p_id, p), 'families', fams_old),
      jsonb_build_object('people', jsonb_build_object(p_id, 'null'::jsonb), 'families', fams_new),
      'Deleted ' || lbl);
  d := family_tree.apply_state(d, jsonb_build_object(p_id, 'null'::jsonb), fams_new);
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.undo_edit(p_token text, p_log_id bigint) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; d jsonb; r family_tree.edit_log; p jsonb;
begin
  u := family_tree.require_user(p_token);
  select data into d from family_tree.content where key = 'data' for update;
  select * into r from family_tree.edit_log where id = p_log_id for update;
  if not found then raise exception 'No such change.' using errcode = '22023'; end if;
  if r.undone_at is not null then raise exception 'That change has already been undone.' using errcode = '22023'; end if;
  if r.kind = 'undo' then raise exception 'An undo cannot be undone; just make the edit again.' using errcode = '22023'; end if;
  if r.kind = 'field' then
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
    d := family_tree.apply_state(d, r.old_value->'people', r.old_value->'families');
  end if;
  update family_tree.edit_log set undone_at = now(), undone_by = u.username where id = r.id;
  insert into family_tree.edit_log(username, kind, person_id, label, field, old_value, new_value, ref_id, summary)
    values (u.username, 'undo', r.person_id, r.label, r.field, r.new_value, r.old_value, r.id, 'Undid change #' || r.id);
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'person_id', r.person_id);
end $$;

create or replace function public.get_history(p_token text, p_person text default null, p_limit int default 300) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(x order by (x->>'id')::bigint desc) from (
    select jsonb_build_object('id', id, 'ts', ts, 'username', username, 'kind', kind, 'person_id', person_id, 'label', label,
      'field', field, 'old', case when kind in ('field', 'undo') then old_value end, 'new', case when kind in ('field', 'undo') then new_value end,
      'summary', summary, 'ref_id', ref_id, 'resolves', resolves_question, 'undone_at', undone_at, 'undone_by', undone_by) x
    from family_tree.edit_log where p_person is null or person_id = p_person order by id desc limit least(greatest(coalesce(p_limit, 300), 1), 1000)) s), '[]'::jsonb);
end $$;

create or replace function public.save_question(p_token text, p_key text, p_done boolean, p_note text) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; n text;
begin
  u := family_tree.require_user(p_token);
  if p_key is null or p_key !~ '^[a-z0-9_-]{1,40}$' then raise exception 'Bad question key.' using errcode = '22023'; end if;
  n := coalesce(p_note, '');
  if length(n) > 4000 then raise exception 'The note is too long (at most 4000 characters).' using errcode = '22023'; end if;
  if n ~ '[\x01-\x08\x0b\x0c\x0e-\x1f\x7f]' then raise exception 'The note contains a character that is not allowed.' using errcode = '22023'; end if;
  if (select count(*) from family_tree.question_notes) >= 100 and not exists (select 1 from family_tree.question_notes where k = p_key) then
    raise exception 'Too many questions.' using errcode = '22023';
  end if;
  insert into family_tree.question_notes(k, done, note, updated_by, updated_at) values (p_key, coalesce(p_done, false), n, u.username, now())
  on conflict (k) do update set done = excluded.done, note = excluded.note, updated_by = excluded.updated_by, updated_at = excluded.updated_at;
  return jsonb_build_object('ok', true, 'by', u.username, 'at', now());
end $$;

create or replace function public.get_content(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return jsonb_build_object(
    'username', u.username,
    'data', (select data from family_tree.content where key = 'data') || jsonb_build_object(
      'me', u.username,
      'qstate', (select coalesce(jsonb_object_agg(k, jsonb_build_object('done', done, 'note', note, 'by', updated_by, 'at', updated_at)), '{}'::jsonb) from family_tree.question_notes)),
    'bundle', (select data from family_tree.content where key = 'bundle'),
    'scans', (select coalesce(jsonb_agg(n order by n), '[]'::jsonb) from family_tree.scans));
end $$;

create or replace function public.admin_get_state(p_secret text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
begin
  perform family_tree.check_admin(p_secret);
  return jsonb_build_object('data', (select data from family_tree.content where key = 'data'),
    'max_log_id', coalesce((select max(id) from family_tree.edit_log), 0));
end $$;

revoke execute on function public.edit_person(text, text, jsonb, boolean), public.add_person(text, jsonb, jsonb),
  public.delete_person(text, text, boolean), public.undo_edit(text, bigint), public.get_history(text, text, int),
  public.save_question(text, text, boolean, text), public.admin_get_state(text) from public;
grant execute on function public.edit_person(text, text, jsonb, boolean), public.add_person(text, jsonb, jsonb),
  public.delete_person(text, text, boolean), public.undo_edit(text, bigint), public.get_history(text, text, int),
  public.save_question(text, text, boolean, text), public.admin_get_state(text) to anon, authenticated;
