-- ============================================================================
-- MEDIL — 0009 · Expand the CPGE scope
--
-- MPSI → MP / PSI, MP2I → MPI, PCSI → PC / PSI, classes étoile included.
-- Keep this list in sync with lib/content/taxonomy.ts.
-- ============================================================================

-- The original inline checks were auto-named courses_level_check and
-- exercises_level_check. The DO block also handles a renamed constraint so
-- this migration is safe on projects that were customised manually.
do $$
declare
  con record;
begin
  for con in
    select t.relname as table_name, c.conname as constraint_name
    from pg_constraint c
    join pg_class t on t.oid = c.conrelid
    join pg_namespace n on n.oid = t.relnamespace
    where n.nspname = 'public'
      and t.relname in ('courses', 'exercises')
      and c.contype = 'c'
      and pg_get_constraintdef(c.oid) ilike '%level%'
  loop
    execute format(
      'alter table public.%I drop constraint %I',
      con.table_name,
      con.constraint_name
    );
  end loop;
end $$;

alter table public.courses
  add constraint courses_level_check
  check (
    level in (
      'MPSI', 'MP2I', 'PCSI',
      'MP', 'MP*', 'MPI', 'MPI*',
      'PC', 'PC*', 'PSI', 'PSI*'
    )
  );

alter table public.exercises
  add constraint exercises_level_check
  check (
    level is null
    or level in (
      'MPSI', 'MP2I', 'PCSI',
      'MP', 'MP*', 'MPI', 'MPI*',
      'PC', 'PC*', 'PSI', 'PSI*'
    )
  );

-- The public /concours page now filters by filière.
create index if not exists papers_track_idx on public.papers (track);

comment on column public.courses.level is
  'CPGE level: MPSI, MP2I, PCSI, MP, MP*, MPI, MPI*, PC, PC*, PSI, PSI*.';
comment on column public.exercises.level is
  'CPGE level: MPSI, MP2I, PCSI, MP, MP*, MPI, MPI*, PC, PC*, PSI, PSI*.';
