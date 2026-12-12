-- ============================================================================
-- MEDIL — FTS5 search index
--
-- Replaces public.search_content() from Supabase (pg_trgm + unaccent +
-- to_tsvector('french')).
--
-- `unicode61 remove_diacritics 2` makes matching accent-insensitive:
-- "reduction" and "réduction" tokenize to the same term, and queries are
-- case-insensitive. The application still normalizes query input (lowercase,
-- NFD strip) before calling MATCH, so both paths behave the same.
--
-- The table is contentful (not contentless) so search results can select
-- title/meta without joining back to four source tables.
-- ============================================================================

CREATE VIRTUAL TABLE IF NOT EXISTS `search_content` USING fts5(
  result_type UNINDEXED,
  result_id UNINDEXED,
  title,
  meta UNINDEXED,
  body,
  tokenize = 'unicode61 remove_diacritics 2'
);

-- ---------------------------------------------------------------------------
-- courses
-- ---------------------------------------------------------------------------
CREATE TRIGGER IF NOT EXISTS courses_search_ai
AFTER INSERT ON courses
WHEN new.status = 'published'
BEGIN
  DELETE FROM search_content WHERE result_type = 'course' AND result_id = new.id;
  INSERT INTO search_content (result_type, result_id, title, meta, body)
  VALUES (
    'course',
    new.id,
    new.title,
    trim(
      coalesce(new.subject, '') || ' · ' || coalesce(new.level, '') ||
      coalesce(' · ' || nullif(new.tag, ''), '')
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.description, '') || ' ' ||
      coalesce(new.tag, '') || ' ' || coalesce(new.subject, '') || ' ' ||
      coalesce(new.level, '') || ' ' || coalesce(new.formula, '')
  );
END;

CREATE TRIGGER IF NOT EXISTS courses_search_au
AFTER UPDATE ON courses
BEGIN
  DELETE FROM search_content WHERE result_type = 'course' AND result_id = old.id;
  INSERT INTO search_content (result_type, result_id, title, meta, body)
  SELECT
    'course',
    new.id,
    new.title,
    trim(
      coalesce(new.subject, '') || ' · ' || coalesce(new.level, '') ||
      coalesce(' · ' || nullif(new.tag, ''), '')
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.description, '') || ' ' ||
      coalesce(new.tag, '') || ' ' || coalesce(new.subject, '') || ' ' ||
      coalesce(new.level, '') || ' ' || coalesce(new.formula, '')
  WHERE new.status = 'published';
END;

CREATE TRIGGER IF NOT EXISTS courses_search_ad
AFTER DELETE ON courses
BEGIN
  DELETE FROM search_content WHERE result_type = 'course' AND result_id = old.id;
END;

-- ---------------------------------------------------------------------------
-- exercises
-- ---------------------------------------------------------------------------
CREATE TRIGGER IF NOT EXISTS exercises_search_ai
AFTER INSERT ON exercises
WHEN new.status = 'published'
BEGIN
  DELETE FROM search_content WHERE result_type = 'exercise' AND result_id = new.id;
  INSERT INTO search_content (result_type, result_id, title, meta, body)
  VALUES (
    'exercise',
    new.id,
    new.title,
    trim(
      coalesce(new.subject, '') ||
      coalesce(' · ' || nullif(new.level, ''), '') ||
      coalesce(' · ' || nullif(new.tag, ''), '')
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.teaser, '') || ' ' ||
      coalesce(new.tag, '') || ' ' || coalesce(new.source, '') || ' ' ||
      coalesce(new.subject, '') || ' ' || coalesce(new.level, '') || ' ' ||
      coalesce(new.statement, '')
  );
END;

CREATE TRIGGER IF NOT EXISTS exercises_search_au
AFTER UPDATE ON exercises
BEGIN
  DELETE FROM search_content WHERE result_type = 'exercise' AND result_id = old.id;
  INSERT INTO search_content (result_type, result_id, title, meta, body)
  SELECT
    'exercise',
    new.id,
    new.title,
    trim(
      coalesce(new.subject, '') ||
      coalesce(' · ' || nullif(new.level, ''), '') ||
      coalesce(' · ' || nullif(new.tag, ''), '')
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.teaser, '') || ' ' ||
      coalesce(new.tag, '') || ' ' || coalesce(new.source, '') || ' ' ||
      coalesce(new.subject, '') || ' ' || coalesce(new.level, '') || ' ' ||
      coalesce(new.statement, '')
  WHERE new.status = 'published';
END;

CREATE TRIGGER IF NOT EXISTS exercises_search_ad
AFTER DELETE ON exercises
BEGIN
  DELETE FROM search_content WHERE result_type = 'exercise' AND result_id = old.id;
END;

-- ---------------------------------------------------------------------------
-- papers
-- ---------------------------------------------------------------------------
CREATE TRIGGER IF NOT EXISTS papers_search_ai
AFTER INSERT ON papers
WHEN new.status = 'published'
BEGIN
  DELETE FROM search_content WHERE result_type = 'paper' AND result_id = new.id;
  INSERT INTO search_content (result_type, result_id, title, meta, body)
  VALUES (
    'paper',
    new.id,
    new.title,
    trim(
      coalesce(new.school, '') || ' · ' || coalesce(new.subject, '') ||
      ' · ' || cast(new.year as text)
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.school, '') || ' ' ||
      coalesce(new.subject, '') || ' ' || coalesce(new.track, '') || ' ' ||
      coalesce(new.short, '') || ' ' || coalesce(new.parts, '') || ' ' ||
      cast(new.year as text)
  );
END;

CREATE TRIGGER IF NOT EXISTS papers_search_au
AFTER UPDATE ON papers
BEGIN
  DELETE FROM search_content WHERE result_type = 'paper' AND result_id = old.id;
  INSERT INTO search_content (result_type, result_id, title, meta, body)
  SELECT
    'paper',
    new.id,
    new.title,
    trim(
      coalesce(new.school, '') || ' · ' || coalesce(new.subject, '') ||
      ' · ' || cast(new.year as text)
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.school, '') || ' ' ||
      coalesce(new.subject, '') || ' ' || coalesce(new.track, '') || ' ' ||
      coalesce(new.short, '') || ' ' || coalesce(new.parts, '') || ' ' ||
      cast(new.year as text)
  WHERE new.status = 'published';
END;

CREATE TRIGGER IF NOT EXISTS papers_search_ad
AFTER DELETE ON papers
BEGIN
  DELETE FROM search_content WHERE result_type = 'paper' AND result_id = old.id;
END;

-- ---------------------------------------------------------------------------
-- forum_threads
-- ---------------------------------------------------------------------------
CREATE TRIGGER IF NOT EXISTS forum_threads_search_ai
AFTER INSERT ON forum_threads
WHEN new.status = 'published'
BEGIN
  DELETE FROM search_content WHERE result_type = 'thread' AND result_id = new.id;
  INSERT INTO search_content (result_type, result_id, title, meta, body)
  VALUES (
    'thread',
    new.id,
    new.title,
    trim(
      coalesce(new.category, '') ||
      coalesce(' · ' || nullif(new.author_name, ''), '')
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.body, '') || ' ' ||
      coalesce(new.excerpt, '') || ' ' || coalesce(new.category, '') || ' ' ||
      coalesce(new.tags, '') || ' ' || coalesce(new.author_name, '')
  );
END;

CREATE TRIGGER IF NOT EXISTS forum_threads_search_au
AFTER UPDATE ON forum_threads
BEGIN
  DELETE FROM search_content WHERE result_type = 'thread' AND result_id = old.id;
  INSERT INTO search_content (result_type, result_id, title, meta, body)
  SELECT
    'thread',
    new.id,
    new.title,
    trim(
      coalesce(new.category, '') ||
      coalesce(' · ' || nullif(new.author_name, ''), '')
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.body, '') || ' ' ||
      coalesce(new.excerpt, '') || ' ' || coalesce(new.category, '') || ' ' ||
      coalesce(new.tags, '') || ' ' || coalesce(new.author_name, '')
  WHERE new.status = 'published';
END;

CREATE TRIGGER IF NOT EXISTS forum_threads_search_ad
AFTER DELETE ON forum_threads
BEGIN
  DELETE FROM search_content WHERE result_type = 'thread' AND result_id = old.id;
END;
