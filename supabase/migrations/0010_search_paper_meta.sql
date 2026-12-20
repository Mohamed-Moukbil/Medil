-- Include the paper track in public.search_content() metadata so that two
-- papers from the same school, subject and year remain distinguishable.

create or replace function public.search_content(search_query text)
returns table (
  result_type text,
  result_id text,
  title text,
  meta text,
  score real
)
language sql
stable
security definer
set search_path = public, extensions
as $$
  with params as (
    select
      nullif(trim(search_query), '') as raw,
      websearch_to_tsquery('french', coalesce(nullif(trim(search_query), ''), '')) as tsq,
      extensions.unaccent(coalesce(nullif(trim(search_query), ''), '')) as uq
  )
  select results.*
  from (
    select
      'course'::text as result_type,
      c.id as result_id,
      c.title,
      concat_ws(' · ', c.subject, c.level, c.tag) as meta,
      (
        ts_rank(
          to_tsvector(
            'french',
            coalesce(c.title, '') || ' ' || coalesce(c.description, '') || ' ' || coalesce(c.tag, '')
          ),
          p.tsq
        )
        + case when extensions.unaccent(c.title) ilike '%' || p.uq || '%' then 0.5 else 0 end
      )::real as score
    from public.courses c, params p
    where p.raw is not null
      and c.status = 'published'
      and (
        to_tsvector(
          'french',
          coalesce(c.title, '') || ' ' || coalesce(c.description, '') || ' ' || coalesce(c.tag, '')
        ) @@ p.tsq
        or extensions.unaccent(c.title) ilike '%' || p.uq || '%'
        or extensions.unaccent(coalesce(c.description, '')) ilike '%' || p.uq || '%'
        or extensions.unaccent(coalesce(c.tag, '')) ilike '%' || p.uq || '%'
      )

    union all

    select
      'exercise'::text,
      e.id,
      e.title,
      concat_ws(' · ', e.subject, e.level, e.tag),
      (
        ts_rank(
          to_tsvector(
            'french',
            coalesce(e.title, '') || ' ' || coalesce(e.teaser, '') || ' ' || coalesce(e.tag, '') || ' ' || coalesce(e.source, '')
          ),
          p.tsq
        )
        + case when extensions.unaccent(e.title) ilike '%' || p.uq || '%' then 0.5 else 0 end
      )::real
    from public.exercises e, params p
    where p.raw is not null
      and e.status = 'published'
      and (
        to_tsvector(
          'french',
          coalesce(e.title, '') || ' ' || coalesce(e.teaser, '') || ' ' || coalesce(e.tag, '') || ' ' || coalesce(e.source, '')
        ) @@ p.tsq
        or extensions.unaccent(e.title) ilike '%' || p.uq || '%'
        or extensions.unaccent(coalesce(e.teaser, '')) ilike '%' || p.uq || '%'
        or extensions.unaccent(coalesce(e.tag, '')) ilike '%' || p.uq || '%'
      )

    union all

    select
      'paper'::text,
      paper.id,
      paper.title,
      concat_ws(' · ', paper.school, paper.subject, paper.track, paper.year::text),
      (
        ts_rank(
          to_tsvector(
            'french',
            coalesce(paper.title, '') || ' ' || coalesce(paper.school, '') || ' ' || coalesce(paper.subject, '') || ' ' || coalesce(paper.track, '')
          ),
          p.tsq
        )
        + case when extensions.unaccent(paper.title) ilike '%' || p.uq || '%' then 0.5 else 0 end
      )::real
    from public.papers paper, params p
    where p.raw is not null
      and paper.status = 'published'
      and (
        to_tsvector(
          'french',
          coalesce(paper.title, '') || ' ' || coalesce(paper.school, '') || ' ' || coalesce(paper.subject, '') || ' ' || coalesce(paper.track, '')
        ) @@ p.tsq
        or extensions.unaccent(paper.title) ilike '%' || p.uq || '%'
        or extensions.unaccent(coalesce(paper.school, '')) ilike '%' || p.uq || '%'
        or extensions.unaccent(coalesce(paper.subject, '')) ilike '%' || p.uq || '%'
      )

    union all

    select
      'thread'::text,
      thread.id,
      thread.title,
      concat_ws(' · ', thread.category, thread.author_name),
      (
        ts_rank(
          to_tsvector(
            'french',
            coalesce(thread.title, '') || ' ' || coalesce(thread.body, '') || ' ' || coalesce(thread.category, '')
          ),
          p.tsq
        )
        + case when extensions.unaccent(thread.title) ilike '%' || p.uq || '%' then 0.5 else 0 end
      )::real
    from public.forum_threads thread, params p
    where p.raw is not null
      and thread.status = 'published'
      and (
        to_tsvector(
          'french',
          coalesce(thread.title, '') || ' ' || coalesce(thread.body, '') || ' ' || coalesce(thread.category, '')
        ) @@ p.tsq
        or extensions.unaccent(thread.title) ilike '%' || p.uq || '%'
        or extensions.unaccent(coalesce(thread.body, '')) ilike '%' || p.uq || '%'
        or extensions.unaccent(coalesce(thread.category, '')) ilike '%' || p.uq || '%'
      )
  ) results
  order by results.score desc, results.title asc
  limit 30;
$$;

revoke all on function public.search_content(text) from public;
grant execute on function public.search_content(text) to anon, authenticated;
