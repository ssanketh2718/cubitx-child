begin;
-- Allow up to 6 syllabus-aligned Maths Thinking Sheets per grade and board.
alter table public.cx_work drop constraint if exists cx_work_task_check;
alter table public.cx_work add constraint cx_work_task_check check (
 task in ('earth','orbit','lights','balance','crossing','puddle','shade','mango','buddy','bill') or
 task ~ '^d([1-9]|[12][0-9]|30)m[1-5]$' or task ~ '^math-[cm]-([5-9]|10)-[1-6]$');
commit;
