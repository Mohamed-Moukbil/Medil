-- ============================================================================
-- Include the track in paper search metadata.
--
-- Two papers from the same school, subject and year (for example CCINP 2025
-- Maths for MP and MPI) previously produced identical result subtitles. The
-- track makes them distinguishable in `/recherche` and the search modal.
-- ============================================================================

DROP TRIGGER IF EXISTS papers_search_ai;
CREATE TRIGGER papers_search_ai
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
      coalesce(' · ' || nullif(new.track, ''), '') ||
      ' · ' || cast(new.year as text)
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.school, '') || ' ' ||
      coalesce(new.subject, '') || ' ' || coalesce(new.track, '') || ' ' ||
      coalesce(new.short, '') || ' ' || coalesce(new.parts, '') || ' ' ||
      cast(new.year as text)
  );
END;

DROP TRIGGER IF EXISTS papers_search_au;
CREATE TRIGGER papers_search_au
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
      coalesce(' · ' || nullif(new.track, ''), '') ||
      ' · ' || cast(new.year as text)
    ),
    coalesce(new.title, '') || ' ' || coalesce(new.school, '') || ' ' ||
      coalesce(new.subject, '') || ' ' || coalesce(new.track, '') || ' ' ||
      coalesce(new.short, '') || ' ' || coalesce(new.parts, '') || ' ' ||
      cast(new.year as text)
  WHERE new.status = 'published';
END;

-- Rebuild existing paper rows so their meta column picks up the track.
DELETE FROM search_content WHERE result_type = 'paper';
INSERT INTO search_content (result_type, result_id, title, meta, body)
SELECT
  'paper',
  id,
  title,
  trim(
    coalesce(school, '') || ' · ' || coalesce(subject, '') ||
    coalesce(' · ' || nullif(track, ''), '') ||
    ' · ' || cast(year as text)
  ),
  coalesce(title, '') || ' ' || coalesce(school, '') || ' ' ||
    coalesce(subject, '') || ' ' || coalesce(track, '') || ' ' ||
    coalesce(short, '') || ' ' || coalesce(parts, '') || ' ' ||
    cast(year as text)
FROM papers
WHERE status = 'published';
