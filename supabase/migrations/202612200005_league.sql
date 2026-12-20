begin;
create table public.cx_identity(
 child_id uuid primary key references public.children on delete cascade,
 code text unique not null default ('CX-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,12))),
 participate boolean not null default false
);
create table public.cx_rounds(
 starts timestamptz primary key, title text not null, tasks jsonb not null, solutions integer[] not null
);
create table public.cx_entries(
 starts timestamptz references public.cx_rounds, child_id uuid references public.children on delete cascade,
 grade int not null, score int not null, primary key(starts,child_id)
);
alter table public.cx_identity enable row level security;
alter table public.cx_entries enable row level security;
alter table public.cx_rounds enable row level security;
revoke all on public.cx_identity,public.cx_entries,public.cx_rounds from public,anon,authenticated;
alter table public.cx_roster add column report_allowed boolean not null default false;
create function public.cx_league(kid uuid,allow_play boolean default null,section_id uuid default null,allow_report boolean default null,answers integer[] default null,round_time timestamptz default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare who public.cx_identity; event public.cx_rounds; previous public.cx_entries; level_num int; paid boolean; result jsonb;
begin
select c.class_level::int into level_num from public.children c join public.parents p on p.id=c.parent_id where c.id=kid and p.id=auth.uid() and p.consent_given;
if not found then raise insufficient_privilege;end if;
insert into public.cx_identity(child_id) values(kid) on conflict do nothing;
if allow_play is not null then update public.cx_identity set participate=allow_play where child_id=kid;end if;
if allow_report is not null then update public.cx_roster set report_allowed=allow_report where child_id=kid and class_id=section_id;end if;
select * into who from public.cx_identity where child_id=kid;
select exists(select 1 from public.cx_orders where account=auth.uid() and state='paid' and valid_until>now()) into paid;
select * into event from public.cx_rounds where starts<=now() and starts+interval '7 days'>now() order by starts desc limit 1;
if answers is not null then
 if not paid or not who.participate or level_num not between 5 and 7 or event.starts is null or round_time is distinct from event.starts or cardinality(answers)<>cardinality(event.solutions) or array_ndims(answers)<>1 or array_lower(answers,1)<>1 or exists(select 1 from unnest(answers) a where a is null or a not between 0 and 2) then raise insufficient_privilege; end if;
 insert into public.cx_entries values(event.starts,kid,level_num,(select count(*) from generate_subscripts(answers,1) i where answers[i]=event.solutions[i])) on conflict do nothing;
end if;
select * into previous from public.cx_entries where child_id=kid and starts+interval '7 days'<=now() order by starts desc limit 1;
if found then
select jsonb_build_object('points',previous.score,'total',count(*),'rank',1+count(*) filter(where score>previous.score),'starts',previous.starts) into result from public.cx_entries where starts=previous.starts and grade=previous.grade;
end if;
return jsonb_build_object('code',who.code,'allowed',who.participate,'paid',paid,'result',result,
'classes',(select coalesce(jsonb_agg(jsonb_build_object('id',k.id,'label',k.school||' · '||k.section,'allowed',r.report_allowed)),'[]'::jsonb) from public.cx_roster r join public.cx_classes k on r.class_id=k.id where r.child_id=kid),
'starts',event.starts,'title',event.title,'tasks',case when who.participate and paid and level_num between 5 and 7 then event.tasks end,
'submitted',exists(select 1 from public.cx_entries where child_id=kid and starts=event.starts));
end $$;
create function public.cx_school_progress() returns table(school text,section text,code text,completed bigint,days bigint,latest date,league_points int,class_rank bigint)
language sql stable security definer set search_path='' as $$
with permitted as (
 select k.school,k.section,k.id cid,r.child_id,r.enrolled_at,i.code,i.participate from public.cx_staff t join public.cx_classes k on k.id=t.class_id join public.cx_roster r on r.class_id=k.id join public.children c on c.id=r.child_id join public.parents p on p.id=c.parent_id join public.cx_identity i on i.child_id=r.child_id
 where t.account=auth.uid() and r.report_allowed and p.consent_given
),last_event as (select max(starts) s from public.cx_rounds where starts+interval '7 days'<=now())
select p.school,p.section,p.code,w.completed,w.days,w.latest,e.score,
case when e.score is not null then rank() over(partition by p.cid,e.grade order by e.score desc nulls last) end
from permitted p cross join last_event left join public.cx_entries e on p.participate and e.child_id=p.child_id and e.starts=s and e.starts>=p.enrolled_at
cross join lateral(select count(distinct task) completed,count(distinct (created_at at time zone 'Asia/Kolkata')::date) days,max((created_at at time zone 'Asia/Kolkata')::date) latest from public.cx_work where child_id=p.child_id and finished and task like 'd%m%' and created_at>=greatest(p.enrolled_at,now()-interval '30 days')) w
$$;
revoke all on function public.cx_league,public.cx_school_progress from public,anon;
grant execute on function public.cx_league,public.cx_school_progress to authenticated;
with rounds(n,title,tasks,solutions) as (values
(0,'The school fair','[["12 tickets. Each ride costs 5. How many rides can you take?","1","2","3"],["Team A sold 9 tickets in 3 minutes. B sold 8 in 2 minutes. Who sold more per minute?","A","B","Tie"],["Only 3 of 20 stalls were checked. All 3 had water. What is certain?","All had water","Only 3 had water","At least 3 had water"]]'::jsonb,array[1,1,2]),
(1,'Garden detectives','[["To test sunlight, what should change?","Light only","Water only","Light and soil"],["A plant grew from 7 cm to 12 cm. How much did it grow?","7 cm","12 cm","5 cm"],["Rain and new soil arrived together. Which caused faster growth?","Rain alone","Cannot tell yet","Soil alone"]]',array[0,2,1]),
(2,'Bus stop mystery','[["A bus leaves at 8:10. The ride takes 25 minutes. When do you arrive?","8:25","8:30","8:35"],["There are 20 seats. 4 are taken. Can 17 more sit?","No","Yes","Cannot tell"],["Two buses were late. Are all buses always late?","Yes","Two trips cannot tell us","Never"]]',array[2,0,1]),
(3,'Check the headline','[["A price fell from ₹60 to ₹30. What fraction is left?","Half","One third","Two thirds"],["A poster says every ball is blue. What disproves it?","One blue ball","One red ball","Ten blue balls"],["8 of 12 pupils voted. All 8 chose cricket. How many definitely chose cricket?","4","12","8"]]',array[0,1,2]))
insert into public.cx_rounds select (date_trunc('week',now() at time zone 'Asia/Kolkata')+n*interval '7 days') at time zone 'Asia/Kolkata',title,tasks,solutions from rounds;
commit;
