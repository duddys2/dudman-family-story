-- 020: Family editing UX RPCs (28 Dec 2026).
-- 1) public.edit_family_marriage: edit marriage date & place on an existing family record.
-- 2) public.unlink_parents: detach a person from their current parent family (without deleting the parents).
-- 3) public.link_existing_relative: link an existing person to another person as parent, child, or spouse
--    (with optional p_replace_parents to replace existing parent links cleanly instead of dead-ending).
-- All three require editor/admin role via family_tree.require_editor and log full before/after families
-- in family_tree.edit_log (kind = 'add') so Undo works cleanly.

create or replace function public.edit_family_marriage(
  p_token text,
  p_family_id text,
  p_date text,
  p_place text
) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users;
  d jsonb;
  oldfam jsonb;
  nf jsonb;
  dt text;
  pl text;
  pid text;
  lbl text;
  pnames text;
  summ text;
  rid bigint;
begin
  u := family_tree.require_editor(p_token);
  select data into d from family_tree.content where key = 'data' for update;
  oldfam := family_tree.find_in(d, 'families', p_family_id);
  if oldfam is null then raise exception 'No such family.' using errcode = '22023'; end if;

  dt := family_tree.clean_text(p_date, 'Marriage date', 30);
  if dt is not null and not family_tree.valid_date(dt) then
    raise exception 'That marriage date does not look like a date (try e.g. 28.4.1910, 4.1910 or 1910).' using errcode = '22023';
  end if;
  pl := family_tree.clean_text(p_place, 'Marriage place', 120);

  nf := jsonb_set(
    oldfam,
    '{marriage}',
    jsonb_build_object('date', to_jsonb(dt), 'place', to_jsonb(pl)),
    true
  );

  select string_agg(family_tree.log_name(family_tree.find_in(d, 'people', x)), ' & ')
    into pnames
    from jsonb_array_elements_text(coalesce(oldfam->'partners', '[]'::jsonb)) x
    where family_tree.find_in(d, 'people', x) is not null;

  pid := oldfam->'partners'->>0;
  lbl := coalesce(family_tree.log_name(family_tree.find_in(d, 'people', pid)), p_family_id);
  summ := 'Updated marriage for ' || coalesce(pnames, p_family_id) || ': ' ||
    coalesce(dt, '(no date)') || case when pl is not null then ' in ' || pl else '' end;

  insert into family_tree.edit_log(username, kind, person_id, label, old_value, new_value, summary)
    values (
      u.username, 'add', pid, lbl,
      jsonb_build_object('people', '{}'::jsonb, 'families', jsonb_build_object(p_family_id, oldfam)),
      jsonb_build_object('people', '{}'::jsonb, 'families', jsonb_build_object(p_family_id, nf)),
      summ
    )
    returning id into rid;

  d := family_tree.apply_state(d, '{}'::jsonb, jsonb_build_object(p_family_id, nf));
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'log_id', rid, 'family', nf, 'summary', summ);
end $$;

create or replace function public.unlink_parents(
  p_token text,
  p_person_id text
) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users;
  d jsonb;
  per jsonb;
  oldfam jsonb;
  nf jsonb;
  fid text;
  lbl text;
  pnames text;
  summ text;
  rid bigint;
begin
  u := family_tree.require_editor(p_token);
  select data into d from family_tree.content where key = 'data' for update;
  per := family_tree.find_in(d, 'people', p_person_id);
  if per is null then raise exception 'No such person.' using errcode = '22023'; end if;

  select e into oldfam
    from jsonb_array_elements(d->'families') e
    where (e->'children') ? p_person_id
    limit 1;
  if oldfam is null then raise exception 'This person has no linked parents to remove.' using errcode = '22023'; end if;

  fid := oldfam->>'id';
  nf := jsonb_set(
    oldfam,
    '{children}',
    coalesce((select jsonb_agg(c) from jsonb_array_elements(oldfam->'children') c where c <> to_jsonb(p_person_id)), '[]'::jsonb),
    true
  );

  select string_agg(family_tree.log_name(family_tree.find_in(d, 'people', x)), ' & ')
    into pnames
    from jsonb_array_elements_text(coalesce(oldfam->'partners', '[]'::jsonb)) x
    where family_tree.find_in(d, 'people', x) is not null;

  lbl := family_tree.log_name(per);
  summ := 'Removed parent link for ' || lbl || case when pnames is not null then ' (detached from ' || pnames || ')' else '' end;

  insert into family_tree.edit_log(username, kind, person_id, label, old_value, new_value, summary)
    values (
      u.username, 'add', p_person_id, lbl,
      jsonb_build_object('people', '{}'::jsonb, 'families', jsonb_build_object(fid, oldfam)),
      jsonb_build_object('people', '{}'::jsonb, 'families', jsonb_build_object(fid, nf)),
      summ
    )
    returning id into rid;

  d := family_tree.apply_state(d, '{}'::jsonb, jsonb_build_object(fid, nf));
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'log_id', rid, 'family_id', fid, 'family', nf, 'summary', summ);
end $$;

create or replace function public.link_existing_relative(
  p_token text,
  p_person_id text,
  p_target_id text,
  p_rel text,
  p_family_id text default null,
  p_replace_parents boolean default false
) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  u family_tree.users;
  d jsonb;
  per jsonb;
  tp jsonb;
  oldpf jsonb;
  oldfam jsonb;
  nf jsonb;
  fid text;
  want text := nullif(trim(coalesce(p_family_id, '')), '');
  fams_old jsonb := '{}'::jsonb;
  fams_new jsonb := '{}'::jsonb;
  maxn int;
  lbl text;
  tlbl text;
  summ text;
  rid bigint;
  k text;
  fv jsonb;
begin
  u := family_tree.require_editor(p_token);
  if p_person_id is null or p_target_id is null or p_person_id = p_target_id then
    raise exception 'Choose two different people to link.' using errcode = '22023';
  end if;
  if p_rel is null or p_rel not in ('parent', 'child', 'spouse') then
    raise exception 'Choose how these two people are related.' using errcode = '22023';
  end if;

  select data into d from family_tree.content where key = 'data' for update;
  per := family_tree.find_in(d, 'people', p_person_id);
  tp := family_tree.find_in(d, 'people', p_target_id);
  if per is null or tp is null then raise exception 'No such person.' using errcode = '22023'; end if;

  -- next free family id
  select coalesce(max(n), 0) into maxn from (
    select substring(e->>'id' from 2)::int n from jsonb_array_elements(d->'families') e where e->>'id' ~ '^F\d+$'
    union all select substring(kk from 2)::int from family_tree.edit_log l,
      lateral jsonb_object_keys(case when jsonb_typeof(l.new_value->'families') = 'object' then l.new_value->'families' else '{}'::jsonb end) kk
      where l.kind in ('add', 'delete') and kk ~ '^F\d+$'
    union all select substring(kk from 2)::int from family_tree.edit_log l,
      lateral jsonb_object_keys(case when jsonb_typeof(l.old_value->'families') = 'object' then l.old_value->'families' else '{}'::jsonb end) kk
      where l.kind in ('add', 'delete') and kk ~ '^F\d+$'
  ) x;

  if p_rel = 'parent' then
    -- p_person_id becomes a parent of p_target_id
    select e into oldpf from jsonb_array_elements(d->'families') e where (e->'children') ? p_target_id limit 1;
    if oldpf is not null then
      if (oldpf->'partners') ? p_person_id then
        raise exception 'They are already linked as a parent of this person.' using errcode = '22023';
      end if;
      if p_replace_parents then
        fid := oldpf->>'id';
        fams_old := fams_old || jsonb_build_object(fid, oldpf);
        nf := jsonb_set(oldpf, '{children}',
          coalesce((select jsonb_agg(c) from jsonb_array_elements(oldpf->'children') c where c <> to_jsonb(p_target_id)), '[]'::jsonb), true);
        fams_new := fams_new || jsonb_build_object(fid, nf);
        oldpf := null;
      elsif jsonb_array_length(oldpf->'partners') < 2 then
        fid := oldpf->>'id';
        fams_old := fams_old || jsonb_build_object(fid, oldpf);
        nf := jsonb_set(oldpf, '{partners}', (oldpf->'partners') || to_jsonb(p_person_id), true);
        fams_new := fams_new || jsonb_build_object(fid, nf);
      else
        raise exception 'That person already has two parents in the tree.' using errcode = '22023';
      end if;
    end if;

    if oldpf is null then
      if want is not null and want <> 'new' then
        oldfam := coalesce(fams_new->want, family_tree.find_in(d, 'families', want));
        if oldfam is null or not ((oldfam->'partners') ? p_person_id) then
          raise exception 'That family does not belong to the chosen parent.' using errcode = '22023';
        end if;
        fid := oldfam->>'id';
        if not (fams_old ? fid) then fams_old := fams_old || jsonb_build_object(fid, oldfam); end if;
        nf := jsonb_set(oldfam, '{children}', (oldfam->'children') || to_jsonb(p_target_id), true);
        fams_new := fams_new || jsonb_build_object(fid, nf);
      else
        fid := 'F' || lpad((maxn + 1)::text, 3, '0');
        fams_old := fams_old || jsonb_build_object(fid, 'null'::jsonb);
        nf := jsonb_build_object('id', fid, 'partners', jsonb_build_array(p_person_id), 'children', jsonb_build_array(p_target_id),
          'marriage', jsonb_build_object('date', null, 'place', null), 'notes', null, 'sources', jsonb_build_array('Added by ' || u.username));
        fams_new := fams_new || jsonb_build_object(fid, nf);
      end if;
    end if;

  elsif p_rel = 'child' then
    -- p_person_id becomes a child of p_target_id
    select e into oldpf from jsonb_array_elements(d->'families') e where (e->'children') ? p_person_id limit 1;
    if oldpf is not null then
      if (oldpf->'partners') ? p_target_id then
        raise exception 'They are already linked as a child of this person.' using errcode = '22023';
      end if;
      if p_replace_parents then
        fid := oldpf->>'id';
        fams_old := fams_old || jsonb_build_object(fid, oldpf);
        nf := jsonb_set(oldpf, '{children}',
          coalesce((select jsonb_agg(c) from jsonb_array_elements(oldpf->'children') c where c <> to_jsonb(p_person_id)), '[]'::jsonb), true);
        fams_new := fams_new || jsonb_build_object(fid, nf);
      else
        raise exception 'That person already has parents in the tree.' using errcode = '22023';
      end if;
    end if;

    if want is not null and want <> 'new' then
      oldfam := coalesce(fams_new->want, family_tree.find_in(d, 'families', want));
      if oldfam is null or not ((oldfam->'partners') ? p_target_id) then
        raise exception 'That family does not belong to the chosen parent.' using errcode = '22023';
      end if;
    elsif want is null then
      select e into oldfam from jsonb_array_elements(d->'families') e where (e->'partners') ? p_target_id limit 1;
      if oldfam is not null and (fams_new ? (oldfam->>'id')) then oldfam := fams_new->(oldfam->>'id'); end if;
    end if;

    if oldfam is not null then
      fid := oldfam->>'id';
      if not (fams_old ? fid) then fams_old := fams_old || jsonb_build_object(fid, family_tree.find_in(d, 'families', fid)); end if;
      nf := jsonb_set(oldfam, '{children}', (oldfam->'children') || to_jsonb(p_person_id), true);
      fams_new := fams_new || jsonb_build_object(fid, nf);
    else
      fid := 'F' || lpad((maxn + 1)::text, 3, '0');
      fams_old := fams_old || jsonb_build_object(fid, 'null'::jsonb);
      nf := jsonb_build_object('id', fid, 'partners', jsonb_build_array(p_target_id), 'children', jsonb_build_array(p_person_id),
        'marriage', jsonb_build_object('date', null, 'place', null), 'notes', null, 'sources', jsonb_build_array('Added by ' || u.username));
      fams_new := fams_new || jsonb_build_object(fid, nf);
    end if;

  else
    -- spouse: p_person_id becomes a partner of p_target_id
    if exists (select 1 from jsonb_array_elements(d->'families') e where (e->'partners') ? p_person_id and (e->'partners') ? p_target_id) then
      raise exception 'They are already linked as partners.' using errcode = '22023';
    end if;
    if want is not null and want <> 'new' then
      oldfam := family_tree.find_in(d, 'families', want);
      if oldfam is null or not ((oldfam->'partners') ? p_target_id) then
        raise exception 'That family does not belong to this person.' using errcode = '22023';
      end if;
      if jsonb_array_length(oldfam->'partners') >= 2 then
        raise exception 'That family already has two partners.' using errcode = '22023';
      end if;
    elsif want is null then
      select e into oldfam from jsonb_array_elements(d->'families') e
        where (e->'partners') ? p_target_id and jsonb_array_length(e->'partners') = 1 limit 1;
    end if;

    if oldfam is not null then
      fid := oldfam->>'id';
      fams_old := fams_old || jsonb_build_object(fid, oldfam);
      nf := jsonb_set(oldfam, '{partners}', (oldfam->'partners') || to_jsonb(p_person_id), true);
      fams_new := fams_new || jsonb_build_object(fid, nf);
    else
      fid := 'F' || lpad((maxn + 1)::text, 3, '0');
      fams_old := fams_old || jsonb_build_object(fid, 'null'::jsonb);
      nf := jsonb_build_object('id', fid, 'partners', jsonb_build_array(p_target_id, p_person_id), 'children', '[]'::jsonb,
        'marriage', jsonb_build_object('date', null, 'place', null), 'notes', null, 'sources', jsonb_build_array('Added by ' || u.username));
      fams_new := fams_new || jsonb_build_object(fid, nf);
    end if;
  end if;

  for k, fv in select * from jsonb_each(fams_new) loop
    if fv->>'id' is distinct from k or jsonb_typeof(fv->'partners') <> 'array' or jsonb_typeof(fv->'children') <> 'array'
       or jsonb_typeof(fv->'marriage') <> 'object' or jsonb_typeof(fv->'sources') <> 'array'
       or jsonb_array_length(fv->'partners') > 2 then
      raise exception 'Internal error: incomplete family record (%).', k using errcode = '22023';
    end if;
  end loop;

  lbl := family_tree.log_name(per);
  tlbl := family_tree.log_name(tp);
  summ := 'Linked ' || lbl || ' as ' ||
    case p_rel when 'parent' then 'parent' when 'child' then 'child' else 'spouse/partner' end ||
    ' of ' || tlbl;

  insert into family_tree.edit_log(username, kind, person_id, label, old_value, new_value, summary)
    values (
      u.username, 'add', p_person_id, lbl,
      jsonb_build_object('people', '{}'::jsonb, 'families', fams_old),
      jsonb_build_object('people', '{}'::jsonb, 'families', fams_new),
      summ
    )
    returning id into rid;

  d := family_tree.apply_state(d, '{}'::jsonb, fams_new);
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'log_id', rid, 'family_id', fid, 'families', fams_new, 'summary', summ);
end $$;

revoke execute on function public.edit_family_marriage(text, text, text, text) from public;
grant execute on function public.edit_family_marriage(text, text, text, text) to anon, authenticated;

revoke execute on function public.unlink_parents(text, text) from public;
grant execute on function public.unlink_parents(text, text) to anon, authenticated;

revoke execute on function public.link_existing_relative(text, text, text, text, text, boolean) from public;
grant execute on function public.link_existing_relative(text, text, text, text, text, boolean) to anon, authenticated;

notify pgrst, 'reload schema';
