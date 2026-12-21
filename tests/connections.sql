insert into auth.users values ('00000000-0000-0000-0000-000000000001'),('00000000-0000-0000-0000-000000000002');
insert into parents select id,true from auth.users;
insert into children select id,id from parents;
set role authenticated;
set app.uid='00000000-0000-0000-0000-000000000002';
select cx_connections('apply',info=>'{"school":"ABC","city":"Sangli","section":"6B","grade":6}');
do $$ begin assert cx_connections('staff')->'rooms'='[]';assert not has_function_privilege('authenticated','public.cx_approve_staff(uuid,uuid)','execute');end $$;
reset role;
select cx_approve_staff(auth.uid());
set role authenticated;
do $$
declare staff uuid:=auth.uid(); kid uuid:='00000000-0000-0000-0000-000000000001';
 room uuid:=(cx_connections('staff')#>>'{rooms,0,id}')::uuid;
 code uuid:=(cx_connections('issue',room=>room)->>'issued')::uuid;
begin
 begin perform cx_connections('check',kid,room,code); assert false; exception when raise_exception then assert sqlerrm like 'Select your%'; end;
 perform set_config('app.uid',kid::text,true);
 assert cx_connections('check',kid,null,code)->>'section'='6B';
 assert cx_connections('staff')->'rooms'='[]';
 begin perform cx_connections('issue',room=>room); assert false; exception when raise_exception then assert sqlerrm like 'Check class%'; end;
 perform cx_connections('join',kid,room,code);
 begin perform cx_connections('join',kid,room,code); assert false; exception when raise_exception then assert sqlerrm like 'Code expired%'; end;
 perform set_config('app.uid',staff::text,true);
 assert (select count(*) from cx_school_progress())=0;
 perform set_config('app.uid',kid::text,true);
 assert cx_connections('leave',kid,room)->'rooms'='[]';
end $$;
reset role;
-- A revoked or expired code and a different grade must leave the roster unchanged.
do $$
declare staff uuid:='00000000-0000-0000-0000-000000000002';
 kid uuid:='00000000-0000-0000-0000-000000000001';
 room uuid:=(select class_id from cx_staff where account=staff);
 code uuid;
begin
 perform set_config('app.uid',staff::text,true);
 code:=(cx_connections('issue',room=>room)->>'issued')::uuid;
 perform cx_connections('revoke',ticket=>code);
 assert not exists(select from cx_invites where token=code);
 code:=(cx_connections('issue',room=>room)->>'issued')::uuid;
 perform set_config('app.uid',kid::text,true);
 update children set class_level=7 where id=kid;
 begin perform cx_connections('join',kid,room,code);assert false;exception when raise_exception then assert sqlerrm like 'Class does%';end;
 update children set class_level=6 where id=kid;
 update cx_invites set expires=now()-interval '1 day' where token=code;
 begin perform cx_connections('join',kid,room,code);assert false;exception when raise_exception then assert sqlerrm like 'Code expired%';end;
 assert not exists(select from cx_roster where child_id=kid);
end $$;
update children set class_level=10,board='CBSE' where id='00000000-0000-0000-0000-000000000001';
set role authenticated;
set app.uid='00000000-0000-0000-0000-000000000001';
do $$
declare item text;
begin
 foreach item in array array['math-m-10-1','math-c-9-1','earth','orbit','d1m1','puddle'] loop
  begin perform cx_record_work(gen_random_uuid(),auth.uid(),item,'wrong grade or board',true,1);
  assert false;
  exception when insufficient_privilege then null; end;
 end loop;
 perform cx_record_work(gen_random_uuid(),auth.uid(),'math-c-10-2','Checked',true,1);
 perform cx_record_work(gen_random_uuid(),auth.uid(),'crossing','Done',true,1);
end $$;
reset role;
