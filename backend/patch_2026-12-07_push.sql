-- ═══════════════════════════════════════════════════════════════════════════
-- 1English · патч от 07.12.2026 · push-уведомления
-- ═══════════════════════════════════════════════════════════════════════════
--
-- КАК ПРИМЕНИТЬ. psql "$SUPABASE_DB_URL" -f backend/patch_2026-12-07_push.sql
-- КАК ОТМЕНИТЬ.  drop function if exists public.en_push_save(jsonb);
--                drop table if exists public.en_push;
--
-- ЗАЧЕМ. Телефон ученика, нажавший «Уведомления» в профиле, отдаёт адрес
-- подписки (endpoint + ключи шифрования). Он лежит здесь, а backend/push.mjs
-- берёт его отсюда и шлёт уведомление.
--
-- Ученик таблицу не читает и не пишет напрямую (RLS без политик): адрес
-- подписки — это возможность слать уведомления на чужой телефон. Запись
-- только через en_push_save, и только на себя. Удаление аккаунта
-- (en_delete_me) сносит подписки каскадом.
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.en_push (
  endpoint   text primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  sub        jsonb not null,
  ua         text,
  created_at timestamptz not null default now()
);
alter table public.en_push enable row level security;

create or replace function public.en_push_save(p_sub jsonb, p_ua text default null)
returns text language plpgsql security definer set search_path = public, auth as $$
declare v_id uuid := auth.uid();
begin
  if v_id is null then return 'Не вошли'; end if;
  if coalesce(p_sub->>'endpoint', '') !~ '^https://' or p_sub->'keys'->>'p256dh' is null
     or p_sub->'keys'->>'auth' is null then
    raise exception 'Неверная подписка';
  end if;
  insert into public.en_push (endpoint, user_id, sub, ua)
  values (p_sub->>'endpoint', v_id, p_sub, left(p_ua, 200))
  on conflict (endpoint) do update set user_id = excluded.user_id, sub = excluded.sub,
                                       ua = excluded.ua, created_at = now();
  return 'ok';
end $$;

revoke execute on function public.en_push_save(jsonb, text) from public, anon;
grant   execute on function public.en_push_save(jsonb, text) to authenticated;
