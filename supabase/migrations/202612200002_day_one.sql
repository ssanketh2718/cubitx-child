begin;
alter table public.cx_work drop constraint cx_work_task_check;
alter table public.cx_work add constraint cx_work_task_check check(task in ('lights','crossing','balance','earth','orbit','puddle','mango','shade','buddy','bill'));
create or replace function public.cx_class_report() returns table(school text,section text,total bigint,mission bigint,sheet bigint,both_paths bigint)
language sql stable security definer set search_path='' as $$
 with learners as (
 select k.id,k.school,k.section,r.child_id,
 bool_or(w.task in ('lights','crossing','balance','puddle','mango','shade','buddy','bill')) m, bool_or(w.task in ('earth','orbit')) s
 from public.cx_staff t join public.cx_classes k on k.id=t.class_id
 left join public.cx_roster r on r.class_id=k.id
 left join public.children c on c.id=r.child_id
 left join public.parents p on p.id=c.parent_id
 left join public.cx_work w on w.child_id=c.id and w.shared and p.consent_given is true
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
