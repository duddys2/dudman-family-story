-- 011: add_relative. One atomic RPC that adds a new person AND links them as a parent, spouse, sibling or child of an
-- existing person (creating or updating the Fxxx family record in the same transaction), logs it in edit_log
-- (kind 'add', so it shows in What's New / Edit history and can be undone with undo_edit) and returns the new records.
-- Does not touch add_person / undo_edit / get_whats_new. Applied to Supabase project kjpfffpjdenkkitijbsc on 2026-12-12.
--
-- p_person: same editable fields as add_person (given*, middle, surname, maidenName, gender M/F, birthDate, birthPlace,
--           deathDate, deathPlace, notes), validated by family_tree.person_input.
-- p_link:   {"type": "parent|spouse|sibling|child", "to": "Pxxx", "family": "Fxxx" (optional), "new_family": true (optional)}
--   parent : fills the empty parent slot of the person's existing parent family; errors if both parents are already there;
--            with no parent family yet, creates one with the new parent and the person as child.
--   spouse : "family" = a family of the person with a free partner slot to fill; "new_family" = always create a new family;
--            default = fill a one-partner family if there is one, else create a new family.
--   sibling: adds to the children of the person's parent family; with no parent family yet, creates one (no partners yet)
--            holding both the person and the new sibling, so parents can be added to it later.
--   child  : "family" = one of the person's families; "new_family" = new family with the person as the only parent;
--            default = the person's first family, or a new family if they have none.

create or replace function family_tree.add_relative_core(p_username text, p_person jsonb, p_link jsonb) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  d jsonb; chg jsonb; fld text; v jsonb; np jsonb; nid text; fid text; typ text; tid text; tp jsonb;
  oldfam jsonb; fams_old jsonb := '{}'::jsonb; fams_new jsonb := '{}'::jsonb; want text; mk boolean;
  nowiso text := to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"');
  lbl text; rid bigint; maxn int; summ text; ng text; role text; k text; fv jsonb;
begin
  select data into d from family_tree.content where key = 'data' for update;
  chg := family_tree.person_input(p_person, true);
  if not (chg ? 'given') or chg->'given' = 'null'::jsonb then raise exception 'The given name cannot be empty.' using errcode = '22023'; end if;
  typ := p_link->>'type'; tid := p_link->>'to'; want := nullif(p_link->>'family', '');
  mk := coalesce((p_link->>'new_family') = 'true', false);
  if typ is null or typ not in ('parent', 'spouse', 'sibling', 'child') then raise exception 'Choose how the new person is related.' using errcode = '22023'; end if;
  tp := family_tree.find_in(d, 'people', tid);
  if tp is null then raise exception 'No such person to link to.' using errcode = '22023'; end if;

  -- next free ids; ids that ever appeared in the edit log are skipped too, so a deleted id is never reused
  select coalesce(max(n), 0) into maxn from (
    select substring(e->>'id' from 2)::int n from jsonb_array_elements(d->'people') e where e->>'id' ~ '^P\d+$'
    union all select substring(person_id from 2)::int from family_tree.edit_log where person_id ~ '^P\d+$') x;
  nid := 'P' || lpad((maxn + 1)::text, 3, '0');
  select coalesce(max(n), 0) into maxn from (
    select substring(e->>'id' from 2)::int n from jsonb_array_elements(d->'families') e where e->>'id' ~ '^F\d+$'
    union all select substring(kk from 2)::int from family_tree.edit_log l,
      lateral jsonb_object_keys(case when jsonb_typeof(l.new_value->'families') = 'object' then l.new_value->'families' else '{}'::jsonb end) kk
      where l.kind in ('add', 'delete') and kk ~ '^F\d+$'
    union all select substring(kk from 2)::int from family_tree.edit_log l,
      lateral jsonb_object_keys(case when jsonb_typeof(l.old_value->'families') = 'object' then l.old_value->'families' else '{}'::jsonb end) kk
      where l.kind in ('add', 'delete') and kk ~ '^F\d+$') x;
  fid := 'F' || lpad((maxn + 1)::text, 3, '0');   -- only used if a new family is created

  np := jsonb_build_object('id', nid, 'given', null, 'middle', null, 'surname', null, 'maidenName', null, 'gender', null,
    'birth', jsonb_build_object('date', null, 'place', null), 'death', jsonb_build_object('date', null, 'place', null),
    'notes', null, 'sources', jsonb_build_array('Added by ' || p_username), 'addedBy', jsonb_build_object('by', p_username, 'at', nowiso));
  for fld, v in select * from jsonb_each(chg) loop np := family_tree.pset(np, fld, v); end loop;
  ng := np->>'gender';

  if typ = 'parent' then
    select e into oldfam from jsonb_array_elements(d->'families') with ordinality t(e, o) where e->'children' ? tid order by o limit 1;
    if oldfam is not null then
      if jsonb_array_length(oldfam->'partners') >= 2 then raise exception 'That person already has two parents in the tree.' using errcode = '22023'; end if;
      fid := oldfam->>'id';
      fams_old := jsonb_build_object(fid, oldfam);
      fams_new := jsonb_build_object(fid, jsonb_set(oldfam, '{partners}', (oldfam->'partners') || to_jsonb(nid)));
    end if;
  elsif typ = 'sibling' then
    select e into oldfam from jsonb_array_elements(d->'families') with ordinality t(e, o) where e->'children' ? tid order by o limit 1;
    if oldfam is not null then
      fid := oldfam->>'id';
      fams_old := jsonb_build_object(fid, oldfam);
      fams_new := jsonb_build_object(fid, jsonb_set(oldfam, '{children}', (oldfam->'children') || to_jsonb(nid)));
    end if;
  elsif typ = 'spouse' then
    if want is not null then
      oldfam := family_tree.find_in(d, 'families', want);
      if oldfam is null or not (oldfam->'partners' ? tid) then raise exception 'That family does not include the chosen person.' using errcode = '22023'; end if;
      if jsonb_array_length(oldfam->'partners') >= 2 then raise exception 'That family already has two partners.' using errcode = '22023'; end if;
    elsif not mk then
      select e into oldfam from jsonb_array_elements(d->'families') with ordinality t(e, o)
        where e->'partners' ? tid and jsonb_array_length(e->'partners') = 1 order by o limit 1;
    end if;
    if oldfam is not null then
      fid := oldfam->>'id';
      fams_old := jsonb_build_object(fid, oldfam);
      fams_new := jsonb_build_object(fid, jsonb_set(oldfam, '{partners}', (oldfam->'partners') || to_jsonb(nid)));
    end if;
  else -- child
    if want is not null then
      oldfam := family_tree.find_in(d, 'families', want);
      if oldfam is null or not (oldfam->'partners' ? tid) then raise exception 'That family does not include the chosen parent.' using errcode = '22023'; end if;
    elsif not mk then
      select e into oldfam from jsonb_array_elements(d->'families') with ordinality t(e, o) where e->'partners' ? tid order by o limit 1;
    end if;
    if oldfam is not null then
      fid := oldfam->>'id';
      fams_old := jsonb_build_object(fid, oldfam);
      fams_new := jsonb_build_object(fid, jsonb_set(oldfam, '{children}', (oldfam->'children') || to_jsonb(nid)));
    end if;
  end if;

  if oldfam is null then   -- no suitable family: create a complete new one
    fams_old := jsonb_build_object(fid, 'null'::jsonb);
    fams_new := jsonb_build_object(fid, jsonb_build_object('id', fid,
      'partners', case typ when 'parent' then jsonb_build_array(nid)
                           when 'spouse' then case when ng = 'M' and tp->>'gender' = 'F' then jsonb_build_array(nid, tid) else jsonb_build_array(tid, nid) end
                           when 'child' then jsonb_build_array(tid)
                           else '[]'::jsonb end,
      'marriage', jsonb_build_object('date', null, 'place', null),
      'children', case typ when 'parent' then jsonb_build_array(tid) when 'sibling' then jsonb_build_array(tid, nid) when 'child' then jsonb_build_array(nid) else '[]'::jsonb end,
      'sources', jsonb_build_array('Added by ' || p_username), 'confidence', null, 'notes', null));
  end if;

  -- never write a partial record: the new person and every touched family must be complete
  foreach k in array array['id', 'given', 'middle', 'surname', 'maidenName', 'gender', 'birth', 'death', 'notes', 'sources'] loop
    if not (np ? k) then raise exception 'Internal error: incomplete person record (%).', k using errcode = '22023'; end if;
  end loop;
  for k, fv in select * from jsonb_each(fams_new) loop
    if fv->>'id' is distinct from k or jsonb_typeof(fv->'partners') <> 'array' or jsonb_typeof(fv->'children') <> 'array'
       or jsonb_typeof(fv->'marriage') <> 'object' or jsonb_typeof(fv->'sources') <> 'array'
       or jsonb_array_length(fv->'partners') > 2 then
      raise exception 'Internal error: incomplete family record (%).', k using errcode = '22023';
    end if;
  end loop;

  role := case typ
    when 'parent' then case ng when 'F' then 'the mother' when 'M' then 'the father' else 'a parent' end
    when 'spouse' then case ng when 'F' then 'the wife' when 'M' then 'the husband' else 'a partner' end
    when 'sibling' then case ng when 'F' then 'a sister' when 'M' then 'a brother' else 'a sibling' end
    else case ng when 'F' then 'a daughter' when 'M' then 'a son' else 'a child' end end;
  lbl := family_tree.log_name(np);
  summ := 'Added ' || lbl || ' as ' || role || ' of ' || family_tree.log_name(tp);
  insert into family_tree.edit_log(username, kind, person_id, label, old_value, new_value, summary)
    values (p_username, 'add', nid, lbl,
      jsonb_build_object('people', jsonb_build_object(nid, 'null'::jsonb), 'families', fams_old),
      jsonb_build_object('people', jsonb_build_object(nid, np), 'families', fams_new), summ)
    returning id into rid;
  d := family_tree.apply_state(d, jsonb_build_object(nid, np), fams_new);
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'id', nid, 'log_id', rid, 'family_id', fid, 'person', np, 'families', fams_new, 'summary', summ);
end $$;

create or replace function public.add_relative(p_token text, p_person jsonb, p_link jsonb) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return family_tree.add_relative_core(u.username, p_person, p_link);
end $$;

revoke execute on function family_tree.add_relative_core(text, jsonb, jsonb) from public, anon, authenticated;
revoke execute on function public.add_relative(text, jsonb, jsonb) from public;
grant execute on function public.add_relative(text, jsonb, jsonb) to anon, authenticated;
notify pgrst, 'reload schema';
