-- Supabase already provides the publication. Keep other tables unchanged.
begin;
do $$
begin
  if not exists (select 1 from pg_policies where schemaname='public' and tablename='cx_work' and policyname='household')
     or not (select relrowsecurity from pg_class where oid='public.cx_work'::regclass) then
    raise exception 'Check cx_work household access and RLS before enabling Realtime';
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='cx_work') then
    alter publication supabase_realtime add table public.cx_work;
  end if;
end $$;
commit;
