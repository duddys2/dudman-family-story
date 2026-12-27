-- 019: "New Discoveries" tab — family members can say "I knew about them" for a relative
-- found through parish registers, censuses and archives.
-- Anyone signed in (including view-only accounts) can read the acknowledgements and toggle their own,
-- the same way unknown-photo votes work (018). Access only through security-definer RPCs.

create table if not exists family_tree.discovery_acks (
  id bigint generated always as identity primary key,
  person_id text not null,
  user_id integer references family_tree.users(id) on delete set null,
  username text not null,
  display_name text,
  created_at timestamptz not null default now()
);
create unique index if not exists discovery_acks_once_idx on family_tree.discovery_acks (person_id, lower(username));
create index if not exists discovery_acks_person_idx on family_tree.discovery_acks (person_id, created_at, id);
alter table family_tree.discovery_acks enable row level security;
revoke all on family_tree.discovery_acks from public, anon, authenticated;

create or replace function family_tree.discovery_acks_all() returns jsonb
language sql stable set search_path = family_tree, extensions, pg_temp as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'person_id', a.person_id, 'username', a.username,
      'display_name', coalesce(nullif(a.display_name, ''), a.username),
      'created_at', a.created_at) order by a.created_at, a.id), '[]'::jsonb)
  from family_tree.discovery_acks a
$$;
revoke all on function family_tree.discovery_acks_all() from public, anon, authenticated;

create or replace function public.list_discovery_acks(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  return family_tree.discovery_acks_all();
end $$;

-- One tap to say "I knew about them", one tap again to take it back. Only the caller's own acknowledgement changes.
create or replace function public.toggle_discovery_ack(p_token text, p_person_id text) returns jsonb
language plpgsql security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users; v_pid text := btrim(coalesce(p_person_id, '')); v_deleted int; v_on boolean;
begin
  u := family_tree.require_user(p_token);
  if v_pid = '' or family_tree.find_in((select data from family_tree.content where key = 'data'), 'people', v_pid) is null then
    raise exception 'No such person. / Taková osoba neexistuje.' using errcode = '22023'; end if;
  delete from family_tree.discovery_acks where person_id = v_pid and lower(username) = lower(u.username);
  get diagnostics v_deleted = row_count;
  if v_deleted = 0 then
    insert into family_tree.discovery_acks(person_id, user_id, username, display_name)
      values (v_pid, u.id, u.username, u.username)
      on conflict do nothing;
    v_on := true;
  else
    v_on := false;
  end if;
  return jsonb_build_object('person_id', v_pid, 'acknowledged', v_on, 'acks', family_tree.discovery_acks_all());
end $$;

revoke execute on function public.list_discovery_acks(text), public.toggle_discovery_ack(text, text) from public;
grant execute on function public.list_discovery_acks(text), public.toggle_discovery_ack(text, text) to anon, authenticated;

notify pgrst, 'reload schema';
