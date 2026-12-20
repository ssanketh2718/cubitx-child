begin;
drop function public.cx_school_progress();
create function public.cx_school_progress() returns table(school text,section text,code text,completed bigint,days bigint,latest date,league_points int,class_rank bigint,weeks bigint[])
language sql stable security definer set search_path='' as $$
with permitted as (
 select k.school,k.section,k.id cid,r.child_id,r.enrolled_at,i.code,i.participate from public.cx_staff t join public.cx_classes k on k.id=t.class_id join public.cx_roster r on r.class_id=k.id join public.children c on c.id=r.child_id join public.parents p on p.id=c.parent_id join public.cx_identity i on i.child_id=r.child_id
 where t.account=auth.uid() and r.report_allowed and p.consent_given
),last_event as (select max(starts) s from public.cx_rounds where starts+interval '7 days'<=now())
select p.school,p.section,p.code,w.completed,w.days,w.latest,e.score,
case when e.score is not null then rank() over(partition by p.cid,e.grade order by e.score desc nulls last) end,
array(select case when p.enrolled_at>=now()-interval '7 days'*(3-g.n) then null else
(select count(distinct z.task) from public.cx_work z where z.child_id=p.child_id and z.finished and z.task like 'd%m%'
 and z.created_at>=greatest(p.enrolled_at,now()-interval '7 days'*(4-g.n)) and z.created_at<now()-interval '7 days'*(3-g.n)) end
from generate_series(0,3) g(n) order by g.n)
from permitted p cross join last_event left join public.cx_entries e on p.participate and e.child_id=p.child_id and e.starts=s and e.starts>=p.enrolled_at
cross join lateral(select count(distinct task) completed,count(distinct (created_at at time zone 'Asia/Kolkata')::date) days,max((created_at at time zone 'Asia/Kolkata')::date) latest from public.cx_work where child_id=p.child_id and finished and task like 'd%m%' and created_at>=greatest(p.enrolled_at,now()-interval '30 days')) w
$$;
revoke all on function public.cx_school_progress from public,anon;
grant execute on function public.cx_school_progress to authenticated;
commit;
