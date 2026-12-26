-- Bilingual profile feedback, ratings and Keith-only usage statistics.
create table family_tree.usage_events (
  id bigint generated always as identity primary key,
  username text not null,
  event_type text not null check (event_type in ('page_view','tab_view','profile_view','story_view')),
  target_id text not null,
  target_label text,
  lang text not null check (lang in ('EN','CZ')),
  created_at timestamptz not null default now()
);
create index usage_events_username_idx on family_tree.usage_events(username, created_at desc);
create index usage_events_created_at_idx on family_tree.usage_events(created_at desc);

create table family_tree.item_feedback (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  username text not null,
  item_type text not null check (item_type in ('profile','story','map')),
  item_id text not null check (length(item_id) between 1 and 200),
  item_label text,
  reaction text not null check (reaction in ('like','agree','disagree','comment')),
  comment_text text check (comment_text is null or length(btrim(comment_text)) between 1 and 2000),
  check ((reaction = 'comment' and comment_text is not null) or (reaction <> 'comment' and comment_text is null)),
  check (reaction = 'like' or item_type = 'profile')
);
create unique index item_feedback_like_unique on family_tree.item_feedback(username,item_type,item_id) where reaction='like';
create unique index item_feedback_opinion_unique on family_tree.item_feedback(username,item_type,item_id) where reaction in ('agree','disagree');
create index item_feedback_item_idx on family_tree.item_feedback(item_type,item_id);
create index item_feedback_user_idx on family_tree.item_feedback(username,updated_at desc);

alter table family_tree.usage_events enable row level security;
alter table family_tree.item_feedback enable row level security;
revoke all on table family_tree.usage_events, family_tree.item_feedback from public, anon, authenticated;
revoke all on sequence family_tree.usage_events_id_seq, family_tree.item_feedback_id_seq from public, anon, authenticated;

create function family_tree.log_site_event(p_token text, p_event_type text, p_target_id text, p_target_label text default null, p_lang text default 'EN')
returns jsonb language plpgsql volatile security definer set search_path=family_tree,extensions,pg_temp as $$
declare u family_tree.users; l text := upper(coalesce(p_lang,'EN'));
begin
  u := family_tree.require_user(p_token);
  if p_event_type is null or p_event_type not in ('page_view','tab_view','profile_view','story_view')
     or p_target_id is null or length(btrim(p_target_id)) not between 1 and 200 then
    raise exception 'Invalid event.' using errcode='22023';
  end if;
  if l='CS' then l := 'CZ'; end if;
  if l not in ('EN','CZ') then raise exception 'Invalid language.' using errcode='22023'; end if;
  if (select count(*) from family_tree.usage_events where username=u.username and created_at > now()-interval '1 minute') >= 300 then
    return jsonb_build_object('ok',true,'dropped',true);
  end if;
  insert into family_tree.usage_events(username,event_type,target_id,target_label,lang)
  values(u.username,p_event_type,btrim(p_target_id),left(p_target_label,300),l);
  return jsonb_build_object('ok',true);
end $$;

create function family_tree.submit_item_feedback(p_token text, p_item_type text, p_item_id text, p_item_label text, p_reaction text, p_comment_text text default null, p_active boolean default null)
returns jsonb language plpgsql volatile security definer set search_path=family_tree,extensions,pg_temp as $$
declare u family_tree.users; existing family_tree.item_feedback; c text;
begin
  u := family_tree.require_user(p_token);
  if p_item_type is null or p_item_type not in ('profile','story','map')
     or p_item_id is null or length(btrim(p_item_id)) not between 1 and 200
     or p_reaction is null or p_reaction not in ('like','agree','disagree','comment') then
    raise exception 'Invalid feedback.' using errcode='22023';
  end if;
  if p_reaction <> 'like' and p_item_type <> 'profile' then
    raise exception 'This feedback is only available on profiles.' using errcode='22023';
  end if;
  perform pg_advisory_xact_lock(430043,u.id);
  if p_reaction='comment' then
    c := btrim(coalesce(p_comment_text,''), E' \t\n\r');
    if length(c) not between 1 and 2000 then
      raise exception 'Please write a comment (up to 2000 characters).' using errcode='22023';
    end if;
    if (select count(*) from family_tree.item_feedback where username=u.username and reaction='comment' and created_at > now()-interval '1 hour') >= 60 then
      raise exception 'Too many comments. Please try again later.' using errcode='54000';
    end if;
    insert into family_tree.item_feedback(username,item_type,item_id,item_label,reaction,comment_text)
    values(u.username,p_item_type,btrim(p_item_id),left(p_item_label,300),'comment',c);
  else
    select * into existing from family_tree.item_feedback f
      where f.username=u.username and f.item_type=p_item_type and f.item_id=btrim(p_item_id)
      and ((p_reaction='like' and f.reaction='like') or (p_reaction in ('agree','disagree') and f.reaction in ('agree','disagree')));
    if existing.id is not null and existing.reaction=p_reaction then
      if p_active is null or p_active=false then
        delete from family_tree.item_feedback where id=existing.id;
      end if;
    elsif p_active is null or p_active=true then
      if existing.id is not null then
        update family_tree.item_feedback set reaction=p_reaction, updated_at=now(), item_label=left(p_item_label,300) where id=existing.id;
      else
        insert into family_tree.item_feedback(username,item_type,item_id,item_label,reaction)
        values(u.username,p_item_type,btrim(p_item_id),left(p_item_label,300),p_reaction);
      end if;
    elsif existing.id is not null and p_active=false and existing.reaction=p_reaction then
      delete from family_tree.item_feedback where id=existing.id;
    end if;
  end if;
  return jsonb_build_object('ok',true,'items',coalesce((select jsonb_agg(to_jsonb(f) order by f.updated_at desc,f.id desc)
    from family_tree.item_feedback f where f.item_type=p_item_type and f.item_id=btrim(p_item_id)),'[]'::jsonb));
end $$;

create function family_tree.list_item_feedback(p_token text, p_item_type text default null, p_item_id text default null)
returns jsonb language plpgsql volatile security definer set search_path=family_tree,extensions,pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return coalesce((select jsonb_agg(to_jsonb(f) order by f.updated_at desc,f.id desc)
    from family_tree.item_feedback f
    where (p_item_type is null or f.item_type=p_item_type) and (p_item_id is null or f.item_id=p_item_id)),'[]'::jsonb);
end $$;

create function family_tree.keith_usage_stats(p_token text)
returns jsonb language plpgsql volatile security definer set search_path=family_tree,extensions,pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.user_for_token(p_token);
  if u.id is null or u.must_change or u.username is distinct from 'Keith Dudman' then
    raise sqlstate 'PGRST' using
      message=json_build_object('code','401','message','not authorized')::text,
      detail=json_build_object('status',401,'headers',json_build_object())::text;
  end if;
  return jsonb_build_object(
    'ok',true,
    'generated_at',now(),
    'total_views',(select count(*) from family_tree.usage_events where event_type in ('tab_view','profile_view')),
    'users',coalesce((select jsonb_agg(x order by x.total_views desc,x.username) from (
      select names.username,
        (select count(*) from family_tree.usage_events e where e.username=names.username and e.event_type in ('tab_view','profile_view')) total_views,
        (select count(*) from family_tree.usage_events e where e.username=names.username and e.event_type='page_view') visits,
        greatest((select max(e.created_at) from family_tree.usage_events e where e.username=names.username),
                 (select max(f.updated_at) from family_tree.item_feedback f where f.username=names.username)) last_active,
        coalesce((select jsonb_agg(t) from (
          select e.target_id,count(*) views from family_tree.usage_events e
          where e.username=names.username and e.event_type='tab_view'
          group by e.target_id order by count(*) desc,e.target_id limit 3
        ) t),'[]'::jsonb) favourite_tabs
      from (select username from family_tree.users union select username from family_tree.usage_events union select username from family_tree.item_feedback) names
    ) x),'[]'::jsonb),
    'profiles',coalesce((select jsonb_agg(x) from (
      select target_id,(array_agg(target_label order by created_at desc))[1] target_label,count(*) views,count(distinct username) users
      from family_tree.usage_events where event_type='profile_view'
      group by target_id order by count(*) desc,target_id limit 20
    ) x),'[]'::jsonb),
    'tabs',coalesce((select jsonb_agg(x) from (
      select target_id,(array_agg(target_label order by created_at desc))[1] target_label,count(*) views,count(distinct username) users
      from family_tree.usage_events where event_type='tab_view'
      group by target_id order by count(*) desc,target_id limit 30
    ) x),'[]'::jsonb),
    'top_rated',coalesce((select jsonb_agg(x) from (
      select item_type,item_id,(array_agg(item_label order by updated_at desc))[1] item_label,count(*) likes
      from family_tree.item_feedback where reaction='like'
      group by item_type,item_id order by count(*) desc,max(updated_at) desc limit 20
    ) x),'[]'::jsonb),
    'recent_feedback',coalesce((select jsonb_agg(to_jsonb(x) order by x.updated_at desc,x.id desc) from (
      select * from family_tree.item_feedback where reaction in ('agree','disagree','comment')
      order by updated_at desc,id desc limit 50
    ) x),'[]'::jsonb)
  );
end $$;

-- The hosted site calls public RPCs; family_tree itself remains unexposed.
create function public.log_site_event(p_token text, p_event_type text, p_target_id text, p_target_label text default null, p_lang text default 'EN')
returns jsonb language sql volatile security definer set search_path=family_tree,extensions,pg_temp as $$
 select family_tree.log_site_event(p_token,p_event_type,p_target_id,p_target_label,p_lang);
$$;
create function public.submit_item_feedback(p_token text, p_item_type text, p_item_id text, p_item_label text, p_reaction text, p_comment_text text default null, p_active boolean default null)
returns jsonb language sql volatile security definer set search_path=family_tree,extensions,pg_temp as $$
 select family_tree.submit_item_feedback(p_token,p_item_type,p_item_id,p_item_label,p_reaction,p_comment_text,p_active);
$$;
create function public.list_item_feedback(p_token text, p_item_type text default null, p_item_id text default null)
returns jsonb language sql volatile security definer set search_path=family_tree,extensions,pg_temp as $$
 select family_tree.list_item_feedback(p_token,p_item_type,p_item_id);
$$;
create function public.keith_usage_stats(p_token text)
returns jsonb language sql volatile security definer set search_path=family_tree,extensions,pg_temp as $$
 select family_tree.keith_usage_stats(p_token);
$$;

revoke all on function
 family_tree.log_site_event(text,text,text,text,text),
 family_tree.submit_item_feedback(text,text,text,text,text,text,boolean),
 family_tree.list_item_feedback(text,text,text),
 family_tree.keith_usage_stats(text),
 public.log_site_event(text,text,text,text,text),
 public.submit_item_feedback(text,text,text,text,text,text,boolean),
 public.list_item_feedback(text,text,text),
 public.keith_usage_stats(text)
 from public, anon, authenticated;
grant execute on function
 public.log_site_event(text,text,text,text,text),
 public.submit_item_feedback(text,text,text,text,text,text,boolean),
 public.list_item_feedback(text,text,text),
 public.keith_usage_stats(text)
 to anon, authenticated;

notify pgrst, 'reload schema';
