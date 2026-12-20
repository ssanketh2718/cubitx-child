-- Apply once on staging after confirming existing parents/children UUID keys.
begin;
create table public.cx_work (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  task text not null check(task in ('lights','crossing','balance','earth','orbit')),
  shared boolean not null default false,
  detail text not null check(length(detail) between 1 and 450),
  created_at timestamptz not null default now()
);
create index cx_work_by_child on public.cx_work(child_id,created_at desc);
alter table public.cx_work enable row level security;
revoke all on public.cx_work from public,anon,authenticated;
grant select,delete,update(shared),insert(child_id,task,detail) on public.cx_work to authenticated;
create policy household on public.cx_work for all to authenticated
 using (exists(select 1 from public.children c join public.parents p on p.id=c.parent_id
 where c.id=child_id and c.parent_id=auth.uid() and p.consent_given is true));
-- Only a trusted administrator may provision staff or enrolled learners.
create table public.cx_classes(id uuid primary key default gen_random_uuid(),school text not null,section text not null);
create table public.cx_staff(account uuid references auth.users on delete cascade,class_id uuid references public.cx_classes on delete cascade,primary key(account,class_id));
create table public.cx_roster(child_id uuid references public.children on delete cascade,class_id uuid references public.cx_classes on delete cascade,enrolled_at timestamptz default now() not null,primary key(class_id,child_id));
alter table public.cx_classes enable row level security;
alter table public.cx_staff enable row level security;
alter table public.cx_roster enable row level security;
revoke all on public.cx_classes,public.cx_staff,public.cx_roster from public,anon,authenticated;
create function public.cx_class_report() returns table(school text,section text,total bigint,mission bigint,sheet bigint,both_paths bigint)
language sql stable security definer set search_path='' as $$
 with learners as (
 select k.id,k.school,k.section,r.child_id,
 bool_or(w.task in ('lights','crossing','balance')) m, bool_or(w.task in ('earth','orbit')) s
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
create table public.cx_orders(
 id uuid primary key default gen_random_uuid(),account uuid not null references auth.users on delete restrict,
 created_at timestamptz not null default now(),link_id text unique,checkout text,
 state text not null default 'pending' check(state in ('pending','paid','expired','revoked')),
 valid_until timestamptz
);
create unique index cx_pending on public.cx_orders(account) where state='pending';
alter table public.cx_orders enable row level security;
revoke all on public.cx_orders from public,anon,authenticated;
grant all on public.cx_orders to service_role;
grant select(account,state,valid_until) on public.cx_orders to authenticated;
create policy own_receipts on public.cx_orders for select to authenticated using(account=auth.uid());
create table public.cx_family_cards(
 task text primary key, challenge text not null, guidance text not null
);
alter table public.cx_family_cards enable row level security;
revoke all on public.cx_family_cards from public,anon,authenticated;
grant select on public.cx_family_cards to authenticated;
create policy paid_cards on public.cx_family_cards for select to authenticated
using (exists(select 1 from public.cx_orders o where o.account=auth.uid() and o.state='paid' and o.valid_until>now()));
insert into public.cx_family_cards values
('lights','Arrange five coins tails up. Can you flip every coin to heads if each move flips a coin and its neighbours?','Try the two end coins and the middle one. Ask why repeating a move undoes it.'),
('crossing','Use three toys. Choose a new pair that cannot be left together. Which passenger now has to go first?','The toy involved in both conflicts must go first. Ask your child to demonstrate a failed alternative.'),
('balance','Hide equal piles of buttons under two cups. Leave four buttons outside. There are fourteen altogether. How many are hidden under each cup?','Remove the four visible buttons first. Split the remaining ten into two equal groups. Try three cups next.'),
('earth','Put a sticky dot on a ball. With one fixed torch, can you show sunset twice without moving the torch?','Watch the dot cross from light to shadow twice. Ask what happened between the sunsets.'),
('orbit','Write eight planet names on scraps of paper. Hide two neighbouring planets and ask a partner to restore them.','Try hiding Mars and Jupiter. Ask which one is closer to Earth in the order from the Sun.');
commit;
