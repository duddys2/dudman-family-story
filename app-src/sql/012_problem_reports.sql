-- Private problem reports: signed-in family members can submit; only Keith Dudman can read or resolve.
create table family_tree.problem_reports (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  client_timestamp timestamptz,
  username text not null,
  lang text not null check (lang in ('EN','CZ')),
  tab text,
  profile_pid text,
  profile_name text,
  viewport text,
  details text not null check (length(btrim(details)) between 1 and 10000),
  status text not null default 'open' check (status in ('open','resolved')),
  resolved_at timestamptz
);
create index problem_reports_created_at_idx on family_tree.problem_reports(created_at desc);
create index problem_reports_username_idx on family_tree.problem_reports(username, created_at desc);
alter table family_tree.problem_reports enable row level security;
revoke all on table family_tree.problem_reports from public, anon, authenticated;
revoke all on sequence family_tree.problem_reports_id_seq from public, anon, authenticated;

create function family_tree.submit_problem_report(
  p_token text, p_details text, p_lang text, p_tab text default null,
  p_profile_pid text default null, p_profile_name text default null,
  p_viewport text default null, p_client_timestamp timestamptz default null
) returns jsonb
language plpgsql volatile security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; new_id bigint;
begin
  u := family_tree.require_user(p_token);
  if p_details is null or length(btrim(p_details, E' \t\n\r')) = 0 or length(p_details) > 10000 then
    raise exception 'Please describe the problem (up to 10000 characters).' using errcode = '22023';
  end if;
  if p_lang is null or p_lang not in ('EN','CZ') then
    raise exception 'Invalid language.' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(550055, u.id);
  if (select count(*) from family_tree.problem_reports where username = u.username and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'Too many reports. Please try again later.' using errcode = '54000';
  end if;
  insert into family_tree.problem_reports(username, lang, tab, profile_pid, profile_name, viewport, details, client_timestamp)
  values (u.username, p_lang, left(p_tab,100), left(p_profile_pid,100), left(p_profile_name,300), left(p_viewport,50), btrim(p_details, E' \t\n\r'), p_client_timestamp)
  returning id into new_id;
  return jsonb_build_object('ok', true, 'id', new_id);
end $$;

create function family_tree.keith_list_problem_reports(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  if u.username is distinct from 'Keith Dudman' then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  return coalesce((select jsonb_agg(to_jsonb(r) order by (r.status = 'open') desc, r.created_at desc, r.id desc)
    from family_tree.problem_reports r), '[]'::jsonb);
end $$;

create function family_tree.keith_resolve_problem_report(p_token text, p_id bigint, p_resolved boolean) returns jsonb
language plpgsql volatile security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; r family_tree.problem_reports;
begin
  u := family_tree.require_user(p_token);
  if u.username is distinct from 'Keith Dudman' then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  if p_resolved is null then raise exception 'Invalid status.' using errcode = '22023'; end if;
  update family_tree.problem_reports
     set status = case when p_resolved then 'resolved' else 'open' end,
         resolved_at = case when p_resolved then coalesce(resolved_at, now()) else null end
   where id = p_id returning * into r;
  if not found then raise exception 'Report not found.' using errcode = 'P0002'; end if;
  return jsonb_build_object('ok', true, 'id', r.id, 'status', r.status, 'resolved_at', r.resolved_at);
end $$;

-- The hosted site calls public RPCs; family_tree itself remains unexposed.
create function public.submit_problem_report(
  p_token text, p_details text, p_lang text, p_tab text default null,
  p_profile_pid text default null, p_profile_name text default null,
  p_viewport text default null, p_client_timestamp timestamptz default null
) returns jsonb language sql volatile security definer set search_path = family_tree, extensions, pg_temp as $$
  select family_tree.submit_problem_report(p_token,p_details,p_lang,p_tab,p_profile_pid,p_profile_name,p_viewport,p_client_timestamp);
$$;
create function public.keith_list_problem_reports(p_token text) returns jsonb
language sql stable security definer set search_path = family_tree, extensions, pg_temp as $$
  select family_tree.keith_list_problem_reports(p_token);
$$;
create function public.keith_resolve_problem_report(p_token text, p_id bigint, p_resolved boolean) returns jsonb
language sql volatile security definer set search_path = family_tree, extensions, pg_temp as $$
  select family_tree.keith_resolve_problem_report(p_token,p_id,p_resolved);
$$;

revoke all on function
 family_tree.submit_problem_report(text,text,text,text,text,text,text,timestamptz),
 family_tree.keith_list_problem_reports(text),
 family_tree.keith_resolve_problem_report(text,bigint,boolean),
 public.submit_problem_report(text,text,text,text,text,text,text,timestamptz),
 public.keith_list_problem_reports(text),
 public.keith_resolve_problem_report(text,bigint,boolean)
 from public, anon, authenticated;
grant execute on function
 public.submit_problem_report(text,text,text,text,text,text,text,timestamptz),
 public.keith_list_problem_reports(text),
 public.keith_resolve_problem_report(text,bigint,boolean)
 to anon, authenticated;

notify pgrst, 'reload schema';
