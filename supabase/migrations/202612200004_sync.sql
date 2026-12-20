begin;
alter table public.cx_work drop constraint cx_work_task_check, drop constraint cx_work_detail_check,
 add column finished boolean not null default true,
 add column version bigint not null default 0,
 add constraint cx_work_detail_check check(length(detail) between 1 and 1600),
 add constraint cx_work_task_check check(task in ('earth','orbit','lights','balance','crossing','puddle','shade','mango','buddy','bill') or task ~ '^d([1-9]|[12][0-9]|30)m[1-5]$');
create function public.cx_record_work(attempt uuid,learner uuid,activity text,body text,finished boolean,version bigint)
returns void language plpgsql security definer set search_path='' as $$
begin
 if not exists(select 1 from public.children c join public.parents p on c.parent_id=p.id where c.id=learner and p.id=auth.uid() and p.consent_given is true) then raise insufficient_privilege; end if;
 insert into public.cx_work as w(id,child_id,task,detail,finished,version)
 values(attempt,learner,activity,body,$5,$6)
 on conflict(id) do update set detail=excluded.detail,finished=excluded.finished,version=excluded.version
 where w.child_id=excluded.child_id and w.task=excluded.task and w.version<excluded.version and (not w.finished or excluded.finished);
 if not found and not exists(select 1 from public.cx_work where id=attempt and child_id=learner and task=activity) then raise insufficient_privilege; end if;
end $$;
revoke all on function public.cx_record_work from public,anon;
grant execute on function public.cx_record_work to authenticated;
create or replace function public.cx_class_report() returns table(school text,section text,total bigint,mission bigint,sheet bigint,both_paths bigint)
language sql stable security definer set search_path='' as $$
 with learners as (
 select k.id,k.school,k.section,r.child_id,
 bool_or(w.task not in ('earth','orbit')) m, bool_or(w.task in ('earth','orbit')) s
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
