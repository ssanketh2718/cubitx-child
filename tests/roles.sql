-- Disposable PostgreSQL database only. Load setup first, then migration, then assertions.
create role authenticated;
create role anon;
create role service_role;
create schema auth;
create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$ select current_setting('app.uid')::uuid $$;
grant usage on schema auth to authenticated;
create table parents(id uuid primary key,consent_given boolean);
create table children(id uuid primary key,parent_id uuid references parents,class_level int default 6,board text default 'CBSE');
grant select on parents,children to authenticated;
create publication supabase_realtime;
-- MIGRATION
do $$ begin assert exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='cx_work'); end $$;
insert into auth.users values ('00000000-0000-0000-0000-000000000001'),('00000000-0000-0000-0000-000000000002');
insert into parents select id,true from auth.users;
insert into children select id,id from parents;
insert into cx_classes values ('00000000-0000-0000-0000-000000000010','A','5B');
insert into cx_staff select id,'00000000-0000-0000-0000-000000000010' from auth.users where id::text like '%2';
insert into cx_roster(child_id,class_id,enrolled_at) select id,'00000000-0000-0000-0000-000000000010',now() from children;
set role authenticated;
set app.uid='00000000-0000-0000-0000-000000000001';
insert into cx_work(child_id,task,detail) values(auth.uid(),'earth','attempt');
do $$ begin
assert (select count(*) from cx_work)=1;
assert (select count(*) from cx_family_cards)=0;
assert (select count(*) from cx_class_report())=0;
begin
insert into cx_work(child_id,task,detail) values('00000000-0000-0000-0000-000000000002','earth','wrong');
raise exception 'cross family write allowed';
exception when insufficient_privilege then null; end;
end $$;
set app.uid='00000000-0000-0000-0000-000000000002';
do $$ begin
assert (select count(*) from cx_work)=0;
assert (select total=2 and sheet is null from cx_class_report());
end $$;
reset role;
insert into parents select gen_random_uuid(),true from generate_series(1,8);
insert into children select id,id from parents where id not in (select id from children);
insert into cx_roster(child_id,class_id,enrolled_at) select id,'00000000-0000-0000-0000-000000000010',now() from children on conflict do nothing;
insert into cx_orders(account,state,valid_until) values('00000000-0000-0000-0000-000000000001','paid',now()+interval '1 day');
set role authenticated;
do $$ begin assert (select total=10 and sheet=0 from cx_class_report()); end $$;
set app.uid='00000000-0000-0000-0000-000000000001';
update cx_work set shared=true;
do $$ begin assert (select count(*) from cx_family_cards)=5; end $$;
set app.uid='00000000-0000-0000-0000-000000000002';
do $$ begin assert (select total=10 and sheet=1 from cx_class_report()); end $$;
set app.uid='00000000-0000-0000-0000-000000000001';
insert into cx_work(child_id,task,detail) select auth.uid(),t,'day one' from unnest(array['puddle','mango','shade','buddy','bill']) as t;
set app.uid='00000000-0000-0000-0000-000000000002';
do $$ begin assert (select mission=0 from cx_class_report()); end $$;
set app.uid='00000000-0000-0000-0000-000000000001';
update cx_work set shared=true where task='bill';
set app.uid='00000000-0000-0000-0000-000000000002';
do $$ begin assert (select mission=1 and both_paths=1 from cx_class_report()); end $$;
reset role;
insert into children select gen_random_uuid(),'00000000-0000-0000-0000-000000000001' from generate_series(1,2);
do $$ begin
 begin
 insert into children values(gen_random_uuid(),'00000000-0000-0000-0000-000000000001');
 raise exception 'fourth profile accepted';
 exception when check_violation then null; end;
end $$;
set role authenticated;
set app.uid='00000000-0000-0000-0000-000000000001';
insert into cx_work(child_id,task,detail) values(auth.uid(),'d5m5','I checked the sample.');
select cx_record_work(auth.uid(),auth.uid(),'d30m5','draft',false,1);
select cx_record_work(auth.uid(),auth.uid(),'d30m5','final',true,3);
select cx_record_work(auth.uid(),auth.uid(),'d30m5','late',false,2);
do $$ begin assert (select detail='final' from cx_work where id=auth.uid()); end $$;
set app.uid='00000000-0000-0000-0000-000000000002';
do $$ begin
 begin
 perform cx_record_work(auth.uid(),'00000000-0000-0000-0000-000000000001','d1m1','forged',true,3);
 raise exception 'cross-account write accepted';
 exception when insufficient_privilege then null; end;
end $$;
do $$ begin assert (select count(*)=0 from cx_school_progress());end $$;
set app.uid='00000000-0000-0000-0000-000000000001';
do $$ declare pack jsonb;begin
 pack:=cx_league(auth.uid(),true,'00000000-0000-0000-0000-000000000010',true);
 assert jsonb_array_length(pack->'tasks')=3;
 assert (cx_league(auth.uid(),answers=>array[1,1,2],round_time=>(pack->>'starts')::timestamptz)->>'submitted')::boolean;
 perform cx_league(auth.uid(),answers=>array[0,0,0],round_time=>(pack->>'starts')::timestamptz);
end $$;
reset role;
do $$ begin assert (select count(*)=1 and max(score)=3 from cx_entries);end $$;
set role authenticated;
set app.uid='00000000-0000-0000-0000-000000000002';
do $$ begin assert (select count(*)=1 and bool_and(cardinality(weeks)=4 and weeks[1] is null and weeks[4] is null) from cx_school_progress()); end $$;
set app.uid='00000000-0000-0000-0000-000000000001';
select cx_league(auth.uid(),section_id=>'00000000-0000-0000-0000-000000000010',allow_report=>false);
set app.uid='00000000-0000-0000-0000-000000000002';
do $$ begin
 assert (select count(*)=0 from cx_school_progress());
 assert (cx_league(auth.uid())->>'tasks') is null;
 begin
 perform cx_league('00000000-0000-0000-0000-000000000001',true);
 raise exception 'foreign profile accepted';
 exception when insufficient_privilege then null;end;
end $$;
