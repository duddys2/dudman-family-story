-- Bilingual relationship context release: viewer-only accounts.
alter table family_tree.users add column if not exists role text not null default 'editor';
update family_tree.users
   set role = case when username = 'Keith Dudman' then 'admin' else 'editor' end;
alter table family_tree.users drop constraint if exists users_role_check;
alter table family_tree.users add constraint users_role_check check (
  role in ('admin','editor','viewer') and ((username = 'Keith Dudman') = (role = 'admin'))
);

create or replace function family_tree.require_editor(p_token text)
returns family_tree.users language plpgsql stable security definer
set search_path=family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  if u.role is null or u.role not in ('admin','editor') then
    raise exception 'This account is view-only. / Tento účet je pouze pro prohlížení.' using errcode='42501';
  end if;
  return u;
end $$;
revoke all on function family_tree.require_editor(text) from public, anon, authenticated;

do $mig$
declare f record; def text;
begin
  for f in
    select p.oid, p.proname
    from pg_proc p join pg_namespace n on n.oid=p.pronamespace
    where n.nspname='public' and p.proname in (
      'add_person','add_person_photo','add_relative','add_suggested_relative',
      'delete_person','delete_person_photo','edit_person','edit_photo',
      'save_question','set_lead_status','toggle_lead_pursuing','undo_edit',
      'verify_lead','withdraw_suggested_relative',
      'save_data','save_qstate','save_alan_q')
  loop
    def := pg_get_functiondef(f.oid);
    if position('family_tree.require_user(p_token)' in def)=0 then
      raise exception 'Unexpected authentication in %', f.proname;
    end if;
    execute replace(def,'family_tree.require_user(p_token)','family_tree.require_editor(p_token)');
  end loop;

  def := pg_get_functiondef('public.session_info(text)'::regprocedure);
  execute replace(def, '''username'', u.username,', '''username'', u.username, ''role'', u.role,');

  def := pg_get_functiondef('public.get_content(text)'::regprocedure);
  if position('''username'', u.username,' in def)=0 or position('''me'', u.username,' in def)=0 then
    raise exception 'Unexpected get_content definition';
  end if;
  def := replace(def, '''username'', u.username,', '''username'', u.username, ''role'', u.role,');
  def := replace(def, '''me'', u.username,', '''me'', u.username, ''role'', u.role,');
  execute def;

  def := pg_get_functiondef('public.keith_list_users(text)'::regprocedure);
  execute replace(def, '''username'', u.username,', '''username'', u.username, ''role'', u.role,');

end $mig$;

create or replace function public.keith_set_user_role(p_token text, p_user_id integer, p_role text)
returns jsonb language plpgsql security definer
set search_path=family_tree, extensions, pg_temp as $$
declare caller family_tree.users; target family_tree.users;
begin
  caller := family_tree.require_user(p_token);
  if caller.username <> 'Keith Dudman' or caller.role <> 'admin' then
    raise exception 'Only Keith Dudman can change account roles.' using errcode='42501';
  end if;
  if p_role is null or p_role not in ('editor','viewer') then
    raise exception 'Role must be editor or viewer.' using errcode='22023';
  end if;
  select * into target from family_tree.users where id=p_user_id for update;
  if not found then raise exception 'No such account.' using errcode='P0002'; end if;
  if target.username='Keith Dudman' or target.role='admin' then
    raise exception 'The administrator role cannot be changed.' using errcode='42501';
  end if;
  update family_tree.users set role=p_role where id=target.id;
  return jsonb_build_object('ok',true,'id',target.id,'username',target.username,'role',p_role);
end $$;

create or replace function public.keith_create_user_with_role(p_token text, p_username text, p_role text default 'editor')
returns jsonb language plpgsql security definer
set search_path=family_tree, extensions, pg_temp as $$
declare caller family_tree.users; result jsonb;
begin
  caller := family_tree.require_user(p_token);
  if caller.username <> 'Keith Dudman' or caller.role <> 'admin' then
    raise exception 'Only Keith Dudman can manage family accounts.' using errcode='42501';
  end if;
  if p_role is null or p_role not in ('editor','viewer') then
    raise exception 'Role must be editor or viewer.' using errcode='22023';
  end if;
  result := public.keith_create_user(p_token,p_username);
  if coalesce((result->>'ok')::boolean,false) then
    update family_tree.users set role=p_role where id=(result->>'id')::integer;
    result := result || jsonb_build_object('role',p_role);
  end if;
  return result;
end $$;

revoke all on function public.keith_set_user_role(text,integer,text) from public;
revoke all on function public.keith_create_user_with_role(text,text,text) from public;
grant execute on function public.keith_set_user_role(text,integer,text) to anon, authenticated, service_role;
grant execute on function public.keith_create_user_with_role(text,text,text) to anon, authenticated, service_role;
notify pgrst, 'reload schema';
