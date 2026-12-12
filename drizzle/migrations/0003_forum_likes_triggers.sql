-- ============================================================================
-- MEDIL — forum upvote counters
--
-- Port of Supabase migration 0008: keep forum_threads.upvotes and
-- forum_replies.upvotes in sync with user_likes.
-- ============================================================================

CREATE TRIGGER IF NOT EXISTS user_likes_sync_upvotes_ai
AFTER INSERT ON user_likes
FOR EACH ROW
BEGIN
  UPDATE forum_threads
  SET upvotes = upvotes + 1
  WHERE new.target_type = 'thread' AND id = new.target_id;

  UPDATE forum_replies
  SET upvotes = upvotes + 1
  WHERE new.target_type = 'reply' AND id = new.target_id;
END;

CREATE TRIGGER IF NOT EXISTS user_likes_sync_upvotes_ad
AFTER DELETE ON user_likes
FOR EACH ROW
BEGIN
  UPDATE forum_threads
  SET upvotes = max(0, upvotes - 1)
  WHERE old.target_type = 'thread' AND id = old.target_id;

  UPDATE forum_replies
  SET upvotes = max(0, upvotes - 1)
  WHERE old.target_type = 'reply' AND id = old.target_id;
END;
