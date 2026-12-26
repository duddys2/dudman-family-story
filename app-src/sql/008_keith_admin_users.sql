-- 12 Dec 2026: Keith-only Admin tab (add family logins, reset a starter password).
-- Every function checks the session token with family_tree.require_user AND that the user is 'Keith Dudman'.

create or replace function family_tree.require_keith(p_token text) returns family_tree.users
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
declare u family_tree.users;
begin
  u := family_tree.require_user(p_token);
  if lower(u.username) <> 'keith dudman' then
    raise exception 'Only Keith can manage family accounts.' using errcode = '42501';
  end if;
  return u;
end $$;

-- Friendly temporary password, 10-12 characters, no look-alike characters (0 O o 1 l I).
create or replace function family_tree.temp_password() returns text
language plpgsql volatile set search_path = family_tree, extensions, pg_temp as $$
declare
  letters text := 'abcdefghjkmnpqrstuvwxyz';
  digits  text := '23456789';
  n int := 10 + (get_byte(extensions.gen_random_bytes(1), 0) % 3);
  out text := '';
  i int;
  b int;
begin
  for i in 1..n loop
    b := get_byte(extensions.gen_random_bytes(1), 0);
    if i % 4 = 0 then out := out || substr(digits, (b % length(digits)) + 1, 1);
    else out := out || substr(letters, (b % length(letters)) + 1, 1);
    end if;
  end loop;
  return out;
end $$;

revoke all on function family_tree.require_keith(text), family_tree.temp_password() from public, anon, authenticated;

create or replace function public.keith_list_users(p_token text) returns jsonb
language plpgsql stable security definer set search_path = family_tree, extensions, pg_temp as $$
begin
  perform family_tree.require_keith(p_token);
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', u.id, 'username', u.username, 'must_change', u.must_change,
      'password_changed_at', u.password_changed_at,
      'last_login', (select max(s.created_at) from family_tree.sessions s where s.user_id = u.id)
    ) order by u.id)
    from family_tree.users u), '[]'::jsonb);
end $$;

create or replace function public.keith_create_user(p_token text, p_username text) returns jsonb
language plpgsql volatile security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  v_name text := regexp_replace(btrim(coalesce(p_username, '')), '\s+', ' ', 'g');
  v_pw text;
  v_id int;
begin
  perform family_tree.require_keith(p_token);
  if v_name = '' then
    return jsonb_build_object('ok', false, 'error', 'Please type the person''s name.');
  end if;
  if length(v_name) > 60 or v_name ~ '[\x01-\x1f\x7f<>]' then
    return jsonb_build_object('ok', false, 'error', 'That name is too long or contains a character that is not allowed.');
  end if;
  if exists (select 1 from family_tree.users where lower(username) = lower(v_name)) then
    return jsonb_build_object('ok', false, 'error', 'There is already an account called "' || v_name || '". Use Reset password on that account instead.');
  end if;
  v_pw := family_tree.temp_password();
  insert into family_tree.users(username, password_hash, must_change)
    values (v_name, extensions.crypt(v_pw, extensions.gen_salt('bf', 10)), true)
    returning id into v_id;
  return jsonb_build_object('ok', true, 'id', v_id, 'username', v_name, 'temp_password', v_pw, 'must_change', true);
exception when unique_violation then
  return jsonb_build_object('ok', false, 'error', 'There is already an account with that name.');
end $$;

create or replace function public.keith_reset_user_password(p_token text, p_user_id int) returns jsonb
language plpgsql volatile security definer set search_path = family_tree, extensions, pg_temp as $$
declare
  me family_tree.users;
  t family_tree.users;
  v_pw text;
begin
  me := family_tree.require_keith(p_token);
  select * into t from family_tree.users where id = p_user_id;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'That account no longer exists.');
  end if;
  if t.id = me.id or lower(t.username) = 'keith dudman' then
    return jsonb_build_object('ok', false, 'error', 'Your own account cannot be reset here. Use "Change password" at the top of the page.');
  end if;
  v_pw := family_tree.temp_password();
  update family_tree.users
     set password_hash = extensions.crypt(v_pw, extensions.gen_salt('bf', 10)),
         must_change = true, failed_attempts = 0, locked_until = null
   where id = t.id;
  delete from family_tree.sessions where user_id = t.id;
  return jsonb_build_object('ok', true, 'id', t.id, 'username', t.username, 'temp_password', v_pw);
end $$;

revoke execute on function public.keith_list_users(text), public.keith_create_user(text, text), public.keith_reset_user_password(text, int) from public;
grant execute on function public.keith_list_users(text), public.keith_create_user(text, text), public.keith_reset_user_password(text, int) to anon, authenticated;

notify pgrst, 'reload schema';
