-- Read-only indicators only. Compare migration history and schema before applying changes.
select
  to_regclass('public.parents') is not null and to_regclass('public.children') is not null as base_tables,
  to_regclass('public.cx_work') is not null as m001_work,
  exists(select from pg_constraint where conrelid=to_regclass('public.cx_work') and conname='cx_work_task_check' and pg_get_constraintdef(oid) like '%puddle%') as m002_day_one,
  to_regprocedure('public.cx_limit_children()') is not null as m003_programme,
  to_regprocedure('public.cx_record_work(uuid,uuid,text,text,boolean,bigint)') is not null as m004_sync,
  to_regclass('public.cx_rounds') is not null as m005_league,
  coalesce(pg_get_function_result(to_regprocedure('public.cx_school_progress()')) like '%weeks bigint[]%',false) as m006_school,
  exists(select from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='cx_work') as m007_live,
  exists(select from pg_class where oid=to_regclass('public.cx_work') and relrowsecurity) as work_rls;
