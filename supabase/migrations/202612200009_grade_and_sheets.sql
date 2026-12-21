begin;
alter table public.cx_work drop constraint if exists cx_work_task_check;
alter table public.cx_work add constraint cx_work_task_check check (
 task in ('earth','orbit','lights','balance','crossing','puddle','shade','mango','buddy','bill') or
 task ~ '^d([1-9]|[12][0-9]|30)m[1-5]$' or task ~ '^math-[cm]-([5-9]|10)-[12]$');
create or replace function public.cx_guard_grade() returns trigger language plpgsql security definer set search_path='' as $$
declare g int; b text;
begin
 select class_level::int,board::text into g,b from public.children where id=new.child_id;
 if (case
  when new.task in ('lights','balance','crossing') then g between 8 and 10
  when new.task in ('earth','orbit') then g=5 and b='Maharashtra State Board'
  when new.task like 'math-%' then split_part(new.task,'-',3)=g::text and split_part(new.task,'-',2)=
    case b when 'CBSE' then 'c' when 'Maharashtra State Board' then 'm' end
  else g between 5 and 7 end) is not true then
    raise exception 'Activity does not match this student profile' using errcode='42501';
 end if;
 return new;
end $$;
revoke all on function public.cx_guard_grade from public,anon,authenticated;
drop trigger if exists cx_grade_guard on public.cx_work;
create trigger cx_grade_guard before insert or update of task,child_id,detail,finished on public.cx_work for each row execute function public.cx_guard_grade();
create or replace function public.cx_class_report() returns table(school text,section text,total bigint,mission bigint,sheet bigint,both_paths bigint)
language sql stable security definer set search_path='' as $$
 with learners as (
 select k.id,k.school,k.section,r.child_id,
 bool_or(w.task not in ('earth','orbit') and w.task not like 'math-%') m, bool_or(w.task in ('earth','orbit') or w.task like 'math-%') s
 from public.cx_staff t join public.cx_classes k on k.id=t.class_id
 left join public.cx_roster r on r.class_id=k.id
 left join public.children c on c.id=r.child_id
 left join public.parents p on p.id=c.parent_id
 left join public.cx_work w on w.child_id=c.id and w.finished and w.shared and p.consent_given is true
 and w.created_at>=greatest(r.enrolled_at,now()-interval '30 days')
 where t.account=auth.uid() group by k.id,k.school,k.section,r.child_id
 ) select school,section,count(child_id),
 case when count(child_id)>=10 then count(*) filter(where m) end,
 case when count(child_id)>=10 then count(*) filter(where s) end,
 case when count(child_id)>=10 then count(*) filter(where m and s) end
 from learners group by id,school,section order by school,section
$$;
revoke all on function public.cx_class_report() from public,anon;
grant execute on function public.cx_class_report() to authenticated;
commit;
