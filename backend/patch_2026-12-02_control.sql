-- ═══════════════════════════════════════════════════════════════════════════
-- 1English · патч к схеме от 02.12.2026 · раздел «Контроль»
-- НЕ ПРИМЕНЁН. Запускать можно повторно: ничего не удаляет и не дублирует.
--
-- en_works — БЖБ, диктанты и эссе: одна строка на ученика, вид и урок.
-- Писать в таблицу из браузера нельзя никому. Ученик сдаёт через
-- en_work_submit (статус и попытку ставит база), куратор отвечает через
-- en_work_review. Куратор — админ или учитель, у которого есть карточка
-- этого ученика (связь по номеру, как во всём кабинете учителя).
-- Счёт БЖБ и диктанта приходит с телефона: верные ответы и так лежат в
-- course.js у ученика, поэтому куратор видит и сами ответы.
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.en_works (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references auth.users on delete cascade,
  kind        text not null check (kind in ('test','dict','essay')),
  lesson      text not null check (lesson ~ '^[bepi]([1-9]|1[0-4])$'),
  status      text not null default 'submitted' check (status in ('submitted','returned','accepted')),
  answers     jsonb check (pg_column_size(answers) <= 8000),
  body        text check (length(body) <= 6000),
  right_count int check (right_count >= 0),
  total_count int check (total_count >= 0),
  tries       int not null default 1,
  comment     text check (length(comment) <= 1000),
  prev_comment text check (length(prev_comment) <= 1000),
  reviewed_by uuid references auth.users on delete set null,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  unique (student_id, kind, lesson),
  check (kind <> 'essay' or lesson !~ '^b'),
  check (kind = 'essay' or lesson ~ '^[bepi](3|6|9|12|14)$')
);
create index if not exists en_works_queue_idx on public.en_works (status, submitted_at);

create or replace function public.en_is_curator_of(p_student uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.en_is_admin() or exists (
    select 1 from en_students s join en_teacher_students c on c.phone = s.phone
     where s.id = p_student and c.teacher_id = auth.uid() and not c.archived);
$$;

alter table public.en_works enable row level security;
drop policy if exists en_works_read on public.en_works;
create policy en_works_read on public.en_works
  for select using (student_id = auth.uid() or public.en_is_curator_of(student_id));
revoke insert, update, delete on public.en_works from anon, authenticated;
grant select on public.en_works to authenticated;

create or replace function public.en_work_submit(
  p_kind text, p_lesson text, p_answers jsonb, p_body text, p_right int, p_total int)
returns public.en_works language plpgsql security definer set search_path = public as $$
declare r public.en_works;
begin
  if auth.uid() is null or not exists (select 1 from en_students where id = auth.uid()) then
    raise exception 'нет доступа';
  end if;
  insert into en_works as w (student_id, kind, lesson, answers, body, right_count, total_count)
  values (auth.uid(), p_kind, p_lesson, p_answers, p_body, p_right, p_total)
  on conflict (student_id, kind, lesson) do update
     set status = 'submitted', answers = excluded.answers, body = excluded.body,
         right_count = excluded.right_count, total_count = excluded.total_count,
         tries = w.tries + 1, prev_comment = coalesce(w.comment, w.prev_comment), comment = null,
         submitted_at = now(), reviewed_at = null, reviewed_by = null
   where w.status = 'returned'          -- сданную и принятую работу не переписать
  returning * into r;
  if r.id is null then raise exception 'работа уже у куратора'; end if;
  return r;
end $$;

create or replace function public.en_work_review(p_id uuid, p_status text, p_comment text)
returns public.en_works language plpgsql security definer set search_path = public as $$
declare r public.en_works;
begin
  if p_status is null or p_status not in ('accepted','returned') then raise exception 'неизвестный статус'; end if;
  if p_status = 'returned' and coalesce(trim(p_comment), '') = '' then raise exception 'нужен комментарий'; end if;
  update en_works set status = p_status, comment = nullif(trim(p_comment), ''),
         reviewed_by = auth.uid(), reviewed_at = now()
   where id = p_id and student_id <> auth.uid() and public.en_is_curator_of(student_id)
  returning * into r;
  if r.id is null then raise exception 'нет доступа'; end if;
  return r;
end $$;

revoke execute on function public.en_is_curator_of(uuid) from public, anon;
revoke execute on function public.en_work_submit(text,text,jsonb,text,int,int) from public, anon;
revoke execute on function public.en_work_review(uuid,text,text) from public, anon;
grant execute on function public.en_is_curator_of(uuid) to authenticated;
grant execute on function public.en_work_submit(text,text,jsonb,text,int,int) to authenticated;
grant execute on function public.en_work_review(uuid,text,text) to authenticated;

-- Какое уведомление «Что нового» ученик уже закрыл.
alter table public.en_students add column if not exists news_seen text check (length(news_seen) <= 40);
