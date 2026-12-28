-- 022: shared family views for every signed-in family member (including view-only accounts).
-- Read-only. Keith's Admin functions, account management and resolving reports are unchanged.

create or replace function family_tree.list_problem_reports_public(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', r.id,
      'created_at', r.created_at,
      'username', r.username,
      'details', r.details,
      'status', r.status
    ) order by (r.status = 'open') desc, r.created_at desc, r.id desc)
    from family_tree.problem_reports r), '[]'::jsonb);
end $$;

-- Same usage and feedback sources as family_tree.keith_usage_stats.
-- Rankings are aggregate counts only. Recent feedback and last-active times return only the fields shown.
create or replace function family_tree.list_family_favourites(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return jsonb_build_object(
    'ok', true,
    'generated_at', now(),
    'profiles', coalesce((select jsonb_agg(jsonb_build_object('id', x.target_id, 'views', x.views) order by x.views desc, x.target_id) from (
      select e.target_id, count(*) as views
      from family_tree.usage_events e
      where e.event_type = 'profile_view'
      group by e.target_id
      order by count(*) desc, e.target_id
      limit 20
    ) x), '[]'::jsonb),
    'tabs', coalesce((select jsonb_agg(jsonb_build_object('id', x.target_id, 'views', x.views) order by x.views desc, x.target_id) from (
      select e.target_id, count(*) as views
      from family_tree.usage_events e
      where e.event_type = 'tab_view' and e.target_id <> 'admin'
      group by e.target_id
      order by count(*) desc, e.target_id
      limit 30
    ) x), '[]'::jsonb),
    'top_stories', coalesce((select jsonb_agg(jsonb_build_object('id', x.item_id, 'label', x.item_label, 'likes', x.likes)
        order by x.likes desc, x.last_liked desc, x.item_id) from (
      select f.item_id, (array_agg(f.item_label order by f.updated_at desc))[1] as item_label,
             count(*) as likes, max(f.updated_at) as last_liked
      from family_tree.item_feedback f
      where f.reaction = 'like' and f.item_type = 'story'
      group by f.item_id
      order by count(*) desc, max(f.updated_at) desc, f.item_id
      limit 20
    ) x), '[]'::jsonb),
    'top_profiles', coalesce((select jsonb_agg(jsonb_build_object('id', x.item_id, 'likes', x.likes)
        order by x.likes desc, x.last_liked desc, x.item_id) from (
      select f.item_id, count(*) as likes, max(f.updated_at) as last_liked
      from family_tree.item_feedback f
      where f.reaction = 'like' and f.item_type = 'profile'
      group by f.item_id
      order by count(*) desc, max(f.updated_at) desc, f.item_id
      limit 20
    ) x), '[]'::jsonb),
    'recent_feedback', coalesce((select jsonb_agg(jsonb_build_object(
        'item_type', x.item_type,
        'item_id', x.item_id,
        'item_label', x.item_label,
        'reaction', x.reaction,
        'username', x.username,
        'updated_at', x.updated_at,
        'comment_text', x.comment_text
      ) order by x.updated_at desc, x.id desc) from (
      select f.id, f.item_type, f.item_id, f.item_label, f.reaction, f.username, f.updated_at, f.comment_text
      from family_tree.item_feedback f
      where f.reaction in ('agree','disagree','comment')
      order by f.updated_at desc, f.id desc
      limit 50
    ) x), '[]'::jsonb),
    'recent_activity', coalesce((select jsonb_agg(jsonb_build_object('username', x.username, 'last_active', x.last_active)
        order by x.last_active desc nulls last, x.username) from (
      select names.username,
        greatest((select max(e.created_at) from family_tree.usage_events e where e.username = names.username),
                 (select max(f.updated_at) from family_tree.item_feedback f where f.username = names.username)) as last_active
      from family_tree.users names
    ) x), '[]'::jsonb)
  );
end $$;

-- The hosted site calls public RPCs; family_tree itself remains unexposed.
create or replace function public.list_problem_reports_public(p_token text) returns jsonb
language sql stable security definer set search_path = family_tree, extensions, pg_temp as $$
  select family_tree.list_problem_reports_public(p_token);
$$;
create or replace function public.list_family_favourites(p_token text) returns jsonb
language sql stable security definer set search_path = family_tree, extensions, pg_temp as $$
  select family_tree.list_family_favourites(p_token);
$$;

revoke all on function
 family_tree.list_problem_reports_public(text),
 family_tree.list_family_favourites(text),
 public.list_problem_reports_public(text),
 public.list_family_favourites(text)
 from public, anon, authenticated;
grant execute on function
 public.list_problem_reports_public(text),
 public.list_family_favourites(text)
 to anon, authenticated;

notify pgrst, 'reload schema';
