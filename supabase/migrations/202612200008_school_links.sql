begin;
create table if not exists public.cx_applications(
 account uuid primary key references auth.users on delete cascade,
 school text not null, city text not null, section text not null,
 grade int not null check (grade between 5 and 10), requested timestamptz default now());
alter table public.cx_classes add column if not exists grade int check (grade between 5 and 10);
create table if not exists public.cx_invites(
 token uuid primary key default gen_random_uuid(),
 room uuid not null, issuer uuid not null, expires timestamptz not null default now()+interval '7 days',
 foreign key(issuer,room) references public.cx_staff(account,class_id) on delete cascade);
alter table public.cx_applications enable row level security;
alter table public.cx_invites enable row level security;
revoke all on public.cx_applications,public.cx_invites from public,anon,authenticated;

-- Only a database operator may approve a verified request. Use the existing room UUID for co-teachers.
create or replace function public.cx_approve_staff(who uuid, existing uuid default null)
returns uuid language plpgsql set search_path='' as $$
declare a public.cx_applications; target uuid;
begin
 delete from public.cx_applications where account=who returning * into strict a;
 if existing is null then
   insert into public.cx_classes(school,section,grade) values(a.school||' · '||a.city,a.section,a.grade) returning id into target;
 else
   update public.cx_classes set grade=a.grade where id=existing and (grade is null or grade=a.grade) returning id into strict target;
 end if;
 insert into public.cx_staff values(who,target) on conflict do nothing;
 return target;
end $$;
revoke all on function public.cx_approve_staff from public,anon,authenticated;

create or replace function public.cx_connections(op text, kid uuid default null, room uuid default null,
 ticket uuid default null, info jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid:=auth.uid(); g int; k public.cx_classes; issued uuid;
begin
 if me is null then raise exception 'Sign in again'; end if;
 if op='apply' then
   if not (coalesce(length(trim(info->>'school')),0) between 2 and 100 and
     coalesce(length(trim(info->>'city')),0) between 2 and 60 and
     coalesce(length(trim(info->>'section')),0) between 1 and 20) then raise exception 'Check school details'; end if;
   insert into public.cx_applications(account,school,city,section,grade)
   values(me,trim(info->>'school'),trim(info->>'city'),trim(info->>'section'),(info->>'grade')::int);
 elsif op='cancel' then
   delete from public.cx_applications where account=me;
 elsif op='issue' then
   perform 1 from public.cx_staff s join public.cx_classes c on c.id=s.class_id where s.account=me and c.id=room and c.grade is not null for update of s;
   if not found then raise exception 'Check class assignment and grade'; end if;
   delete from public.cx_invites where issuer=me and expires<=now();
   if (select count(*) from public.cx_invites where issuer=me)>=300 then raise exception 'Too many open invitations'; end if;
   insert into public.cx_invites(room,issuer) values($3,me) returning token into issued;
 elsif op='revoke' then
   delete from public.cx_invites where issuer=me and token=ticket;
 elsif op in ('family','check','join','leave') then
   select c.class_level::int into g from public.children c join public.parents p on p.id=c.parent_id
   where c.id=kid and p.id=me and p.consent_given for update of c,p;
   if not found then raise exception 'Select your own child with consent'; end if;
   if op='leave' then
     delete from public.cx_roster where class_id=room and child_id=kid;
   elsif op in ('check','join') then
     select c.* into k from public.cx_invites i join public.cx_classes c on c.id=i.room
       where i.token=ticket and i.expires>clock_timestamp() for update of i,c;
     if not found then raise exception 'Code expired, invalid or already used'; end if;
     if g is distinct from k.grade then raise exception 'Class does not match this child'; end if;
     if exists(select from public.cx_roster where child_id=kid) then raise exception 'Already connected. Leave the previous class before transferring.'; end if;
     if op='check' then return jsonb_build_object('id',k.id,'school',k.school,'section',k.section); end if;
     if k.id is distinct from room then raise exception 'Review this class again'; end if;
     insert into public.cx_identity(child_id) values(kid) on conflict do nothing;
     insert into public.cx_roster(class_id,child_id,report_allowed) values(k.id,kid,false);
     delete from public.cx_invites where token=ticket;
   end if;
   return jsonb_build_object('rooms',coalesce((select jsonb_agg(jsonb_build_object('id',c.id,'school',c.school,'section',c.section))
     from public.cx_roster r join public.cx_classes c on c.id=r.class_id where r.child_id=kid),'[]'));
 elsif op<>'staff' or op is null then raise exception 'Unsupported action';
 end if;
 return jsonb_build_object('issued',issued,'pending',(select a.school||' · '||a.section from public.cx_applications a where account=me),
 'rooms',coalesce((select jsonb_agg(jsonb_build_object('id',c.id,'school',c.school,'section',c.section,'grade',c.grade))
 from public.cx_staff s join public.cx_classes c on c.id=s.class_id where s.account=me),'[]'),
 'codes',coalesce((select jsonb_agg(i order by i.expires desc) from public.cx_invites i where issuer=me and expires>now()),'[]'));
end $$;
revoke all on function public.cx_connections from public,anon;
grant execute on function public.cx_connections to authenticated;
commit;
