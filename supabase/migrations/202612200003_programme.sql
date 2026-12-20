begin;
alter table public.cx_work drop constraint cx_work_task_check;
alter table public.cx_work add constraint cx_work_task_check check(task in ('lights','crossing','balance','earth','orbit','puddle','mango','shade','buddy','bill','d1m1','d1m2','d1m3','d1m4','d1m5','d2m1','d2m2','d2m3','d2m4','d2m5','d3m1','d3m2','d3m3','d3m4','d3m5','d4m1','d4m2','d4m3','d4m4','d4m5','d5m1','d5m2','d5m3','d5m4','d5m5'));
create or replace function public.cx_class_report() returns table(school text,section text,total bigint,mission bigint,sheet bigint,both_paths bigint)
language sql stable security definer set search_path='' as $$
 with learners as (
 select k.id,k.school,k.section,r.child_id,
 bool_or(w.task in ('lights','crossing','balance','puddle','mango','shade','buddy','bill','d1m1','d1m2','d1m3','d1m4','d1m5','d2m1','d2m2','d2m3','d2m4','d2m5','d3m1','d3m2','d3m3','d3m4','d3m5','d4m1','d4m2','d4m3','d4m4','d4m5','d5m1','d5m2','d5m3','d5m4','d5m5')) m, bool_or(w.task in ('earth','orbit')) s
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
alter table public.cx_orders
 add column plan text not null default 'annual' check(plan in ('monthly','annual')),
 add column seats integer not null default 1 check(seats between 1 and 3),
 add column amount_paise integer not null default 99900,
 add constraint cx_price check(amount_paise=(case plan when 'monthly' then 14900 else 99900 end)*(10+8*(seats-1))/10);
grant select(plan,seats) on public.cx_orders to authenticated;
create function public.cx_limit_children() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if tg_op='UPDATE' and old.parent_id is not distinct from new.parent_id then return new; end if;
 perform 1 from public.parents where id=new.parent_id for update;
 if (select count(*) from public.children where parent_id=new.parent_id)>=3 then
 raise exception 'Maximum 3 children per parent' using errcode='23514';
 end if;
 return new;
end $$;
revoke all on function public.cx_limit_children() from public,anon,authenticated;
create trigger cx_three before insert or update of parent_id on public.children for each row execute function public.cx_limit_children();
commit;
