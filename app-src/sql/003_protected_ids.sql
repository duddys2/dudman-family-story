create or replace function public.get_content(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return jsonb_build_object(
    'username', u.username,
    'data', (select data from family_tree.content where key = 'data') || jsonb_build_object(
      'me', u.username,
      'protectedIds', coalesce((select data->'protected' from family_tree.content where key = 'config'), '[]'::jsonb),
      'qstate', (select coalesce(jsonb_object_agg(k, jsonb_build_object('done', done, 'note', note, 'by', updated_by, 'at', updated_at)), '{}'::jsonb) from family_tree.question_notes)),
    'bundle', (select data from family_tree.content where key = 'bundle'),
    'scans', (select coalesce(jsonb_agg(n order by n), '[]'::jsonb) from family_tree.scans));
end $$;
