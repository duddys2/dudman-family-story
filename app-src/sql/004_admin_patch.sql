-- Edit-safe import of new source material: applies a patch (people/families/scans) on top of the LIVE dataset,
-- logs it as one undoable entry in the edit log. Never overwrites the dataset wholesale.
create or replace function public.admin_apply_patch(p_secret text, p_label text, p_people jsonb, p_families jsonb, p_scans jsonb) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare d jsonb; k text; v jsonb; oldp jsonb := '{}'::jsonb; oldf jsonb := '{}'::jsonb; rid bigint;
begin
  perform family_tree.check_admin(p_secret);
  select data into d from family_tree.content where key = 'data' for update;
  for k, v in select * from jsonb_each(coalesce(p_people, '{}'::jsonb)) loop
    oldp := oldp || jsonb_build_object(k, coalesce(family_tree.find_in(d, 'people', k), 'null'::jsonb));
  end loop;
  for k, v in select * from jsonb_each(coalesce(p_families, '{}'::jsonb)) loop
    oldf := oldf || jsonb_build_object(k, coalesce(family_tree.find_in(d, 'families', k), 'null'::jsonb));
  end loop;
  insert into family_tree.edit_log(username, kind, label, old_value, new_value, summary)
    values ('Import', 'add', p_label,
      jsonb_build_object('people', oldp, 'families', oldf),
      jsonb_build_object('people', coalesce(p_people, '{}'::jsonb), 'families', coalesce(p_families, '{}'::jsonb)),
      p_label) returning id into rid;
  d := family_tree.apply_state(d, p_people, p_families);
  for k, v in select * from jsonb_each(coalesce(p_scans, '{}'::jsonb)) loop d := family_tree.upsert_in(d, 'scans', k, v); end loop;
  update family_tree.content set data = d, updated_at = now() where key = 'data';
  return jsonb_build_object('ok', true, 'log_id', rid);
end $$;
revoke execute on function public.admin_apply_patch(text, text, jsonb, jsonb, jsonb) from public;
grant execute on function public.admin_apply_patch(text, text, jsonb, jsonb, jsonb) to anon, authenticated;
