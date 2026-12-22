-- ═══════════════════════════════════════════════════════════════════════════
-- 1English · патч от 22.12.2026 · доступ к бонусным урокам
-- ═══════════════════════════════════════════════════════════════════════════
--
-- КАК ПРИМЕНИТЬ. psql "$SUPABASE_DB_URL" -f backend/patch_2026-12-22_bonus.sql
--                или Supabase → SQL Editor → вставить целиком → Run.
--                Запускать можно повторно: ничего не удаляет и не дублирует.
-- КАК ОТМЕНИТЬ.  drop function if exists public.en_bonus_set(uuid[], boolean);
--                drop function if exists public.en_bonus_seen();
--                drop table if exists public.en_bonus;
--
-- ЗАЧЕМ. Бонусные уроки (app/bonus.js) закрыты для всех, кроме тех, кому их
-- открыл админ на вкладке «Бонусы» в дашборде. Нет строки — закрыто.
--
-- Отдельная таблица, а не колонка в en_students: свою строку en_students
-- ученик правит сам, и открыл бы себе раздел одним запросом. Сюда из
-- браузера не пишет никто: открывает en_bonus_set (только админ), отметку
-- «уведомление видел» ставит en_bonus_seen (только себе).
--
-- Закрытие строку не удаляет, а гасит is_open: seen_at остаётся, и после
-- повторного открытия уведомление второй раз не всплывёт.
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.en_bonus (
  student_id uuid primary key references public.en_students(id) on delete cascade,
  is_open    boolean not null default true,
  opened_at  timestamptz not null default now(),
  opened_by  uuid references auth.users(id) on delete set null,
  seen_at    timestamptz
);

alter table public.en_bonus enable row level security;
drop policy if exists en_bonus_read on public.en_bonus;
create policy en_bonus_read on public.en_bonus
  for select using (student_id = auth.uid() or public.en_is_admin());
revoke all on public.en_bonus from anon, authenticated;
grant select on public.en_bonus to authenticated;

create or replace function public.en_bonus_set(p_ids uuid[], p_open boolean)
returns int language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not public.en_is_admin() then raise exception 'нет доступа'; end if;
  if p_open is null then raise exception 'не сказано, открыть или закрыть'; end if;
  if p_open then
    insert into en_bonus as b (student_id, opened_by)
    select s.id, auth.uid() from en_students s where s.id = any(p_ids)
    on conflict (student_id) do update
       set is_open = true, opened_at = now(), opened_by = excluded.opened_by
     where not b.is_open;
  else
    update en_bonus set is_open = false where student_id = any(p_ids) and is_open;
  end if;
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function public.en_bonus_seen()
returns void language sql security definer set search_path = public as $$
  update en_bonus set seen_at = now()
   where student_id = auth.uid() and is_open and seen_at is null;
$$;

revoke execute on function public.en_bonus_set(uuid[], boolean) from public, anon;
revoke execute on function public.en_bonus_seen() from public, anon;
grant   execute on function public.en_bonus_set(uuid[], boolean) to authenticated;
grant   execute on function public.en_bonus_seen() to authenticated;
