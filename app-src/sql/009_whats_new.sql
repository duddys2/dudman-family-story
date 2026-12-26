-- 009: What's New tab. One lightweight read-only RPC returning the latest real family activity.
-- Applied to Supabase project kjpfffpjdenkkitijbsc on 2026-12-12. Safe to re-run.

create or replace function public.get_whats_new(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  v_edits jsonb; v_answers jsonb; v_leads jsonb; v_sugg jsonb; v_latest timestamptz;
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

  v_latest := greatest(
    (select max((e->>'ts')::timestamptz) from jsonb_array_elements(v_edits) e),
    (select max((a->>'updated_at')::timestamptz) from jsonb_array_elements(v_answers) a),
    (select max((l->>'at')::timestamptz) from jsonb_array_elements(v_leads) l),
    (select max((s->>'at')::timestamptz) from jsonb_array_elements(v_sugg) s));

  return jsonb_build_object('edits', v_edits, 'answers', v_answers, 'leads', v_leads,
                            'suggestions', v_sugg, 'latest_ts', v_latest, 'server_now', now());
end $$;

revoke execute on function public.get_whats_new(text) from public;
grant execute on function public.get_whats_new(text) to anon, authenticated;

notify pgrst, 'reload schema';
