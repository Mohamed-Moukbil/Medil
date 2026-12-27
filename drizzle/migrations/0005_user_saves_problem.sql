-- ============================================================================
-- Allow saving problems in user_saves.
--
-- SQLite cannot alter a CHECK constraint in place, so the table is rebuilt with
-- the widened constraint while preserving every existing save row.
-- ============================================================================

CREATE TABLE `user_saves_new` (
  `user_id` text NOT NULL,
  `item_type` text NOT NULL,
  `item_id` text NOT NULL,
  `created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  PRIMARY KEY(`user_id`, `item_type`, `item_id`),
  FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade,
  CONSTRAINT "user_saves_item_type_check" CHECK(item_type in ('course', 'exercise', 'problem'))
);
--> statement-breakpoint
INSERT INTO `user_saves_new` (`user_id`, `item_type`, `item_id`, `created_at`)
SELECT `user_id`, `item_type`, `item_id`, `created_at` FROM `user_saves`;
--> statement-breakpoint
DROP TABLE `user_saves`;
--> statement-breakpoint
ALTER TABLE `user_saves_new` RENAME TO `user_saves`;
--> statement-breakpoint
CREATE INDEX `user_saves_user_idx` ON `user_saves` (`user_id`);
