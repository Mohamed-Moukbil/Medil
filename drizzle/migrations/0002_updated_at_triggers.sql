-- ============================================================================
-- MEDIL — updated_at triggers
--
-- Supabase used public.set_updated_at() on every content/forum table. SQLite
-- has no `SET NEW`, so the trigger updates the row again only when the writer
-- did not already change updated_at. The inner UPDATE changes the column, so
-- the WHEN guard stops recursion.
-- ============================================================================

CREATE TRIGGER IF NOT EXISTS courses_set_updated_at
AFTER UPDATE ON courses
FOR EACH ROW
WHEN new.updated_at = old.updated_at
BEGIN
  UPDATE courses
  SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE id = new.id;
END;

CREATE TRIGGER IF NOT EXISTS exercises_set_updated_at
AFTER UPDATE ON exercises
FOR EACH ROW
WHEN new.updated_at = old.updated_at
BEGIN
  UPDATE exercises
  SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE id = new.id;
END;

CREATE TRIGGER IF NOT EXISTS papers_set_updated_at
AFTER UPDATE ON papers
FOR EACH ROW
WHEN new.updated_at = old.updated_at
BEGIN
  UPDATE papers
  SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE id = new.id;
END;

CREATE TRIGGER IF NOT EXISTS daily_challenges_set_updated_at
AFTER UPDATE ON daily_challenges
FOR EACH ROW
WHEN new.updated_at = old.updated_at
BEGIN
  UPDATE daily_challenges
  SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE id = new.id;
END;

CREATE TRIGGER IF NOT EXISTS forum_threads_set_updated_at
AFTER UPDATE ON forum_threads
FOR EACH ROW
WHEN new.updated_at = old.updated_at
BEGIN
  UPDATE forum_threads
  SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE id = new.id;
END;

CREATE TRIGGER IF NOT EXISTS forum_replies_set_updated_at
AFTER UPDATE ON forum_replies
FOR EACH ROW
WHEN new.updated_at = old.updated_at
BEGIN
  UPDATE forum_replies
  SET updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  WHERE id = new.id;
END;
