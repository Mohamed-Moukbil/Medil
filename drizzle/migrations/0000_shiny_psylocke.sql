CREATE TABLE `account` (
	`id` text PRIMARY KEY NOT NULL,
	`account_id` text NOT NULL,
	`provider_id` text NOT NULL,
	`user_id` text NOT NULL,
	`access_token` text,
	`refresh_token` text,
	`id_token` text,
	`access_token_expires_at` integer,
	`refresh_token_expires_at` integer,
	`scope` text,
	`password` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `account_user_id_idx` ON `account` (`user_id`);--> statement-breakpoint
CREATE INDEX `account_provider_account_idx` ON `account` (`provider_id`,`account_id`);--> statement-breakpoint
CREATE TABLE `session` (
	`id` text PRIMARY KEY NOT NULL,
	`expires_at` integer NOT NULL,
	`token` text NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`ip_address` text,
	`user_agent` text,
	`user_id` text NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `session_token_unique` ON `session` (`token`);--> statement-breakpoint
CREATE INDEX `session_user_id_idx` ON `session` (`user_id`);--> statement-breakpoint
CREATE INDEX `session_expires_at_idx` ON `session` (`expires_at`);--> statement-breakpoint
CREATE TABLE `user` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`email_verified` integer DEFAULT false NOT NULL,
	`image` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`is_admin` integer DEFAULT false NOT NULL,
	`grade` text,
	`avatar_url` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_email_unique` ON `user` (`email`);--> statement-breakpoint
CREATE INDEX `user_is_admin_idx` ON `user` (`is_admin`);--> statement-breakpoint
CREATE TABLE `verification` (
	`id` text PRIMARY KEY NOT NULL,
	`identifier` text NOT NULL,
	`value` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsecond') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `verification_identifier_idx` ON `verification` (`identifier`);--> statement-breakpoint
CREATE TABLE `courses` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`tag` text,
	`subject` text NOT NULL,
	`level` text NOT NULL,
	`color` text,
	`cover_type` text,
	`cover_eq` text,
	`chapters_count` integer DEFAULT 0 NOT NULL,
	`duration` text,
	`students` text,
	`rating` real,
	`featured` integer DEFAULT false NOT NULL,
	`description` text,
	`formula` text,
	`objectives` text DEFAULT '[]' NOT NULL,
	`toc` text DEFAULT '[]' NOT NULL,
	`sections` text DEFAULT '[]' NOT NULL,
	`exercise` text,
	`status` text DEFAULT 'published' NOT NULL,
	`published_at` text,
	`created_by` text,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	FOREIGN KEY (`created_by`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "courses_subject_check" CHECK("courses"."subject" in ('Maths', 'Physique', 'Informatique')),
	CONSTRAINT "courses_level_check" CHECK("courses"."level" in ('MPSI', 'MP2I', 'PCSI', 'MP', 'MP*', 'MPI', 'MPI*', 'PC', 'PC*', 'PSI', 'PSI*')),
	CONSTRAINT "courses_status_check" CHECK("courses"."status" in ('draft', 'published', 'archived')),
	CONSTRAINT "courses_chapters_count_check" CHECK("courses"."chapters_count" >= 0),
	CONSTRAINT "courses_rating_check" CHECK("courses"."rating" is null or ("courses"."rating" >= 0 and "courses"."rating" <= 5)),
	CONSTRAINT "courses_sections_size_check" CHECK(length(cast("courses"."sections" as blob)) < 1900000)
);
--> statement-breakpoint
CREATE INDEX `courses_subject_idx` ON `courses` (`subject`);--> statement-breakpoint
CREATE INDEX `courses_level_idx` ON `courses` (`level`);--> statement-breakpoint
CREATE INDEX `courses_status_idx` ON `courses` (`status`);--> statement-breakpoint
CREATE INDEX `courses_featured_idx` ON `courses` (`featured`) WHERE "courses"."featured" = 1;--> statement-breakpoint
CREATE INDEX `courses_created_by_idx` ON `courses` (`created_by`);--> statement-breakpoint
CREATE TABLE `daily_challenges` (
	`id` text PRIMARY KEY DEFAULT (lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' || substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) || substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6)))) NOT NULL,
	`date` text NOT NULL,
	`exercise_id` text,
	`eyebrow` text,
	`title` text NOT NULL,
	`statement` text,
	`equation` text,
	`participants` integer DEFAULT 0 NOT NULL,
	`xp` integer DEFAULT 0 NOT NULL,
	`steps` text DEFAULT '[]' NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`published_at` text,
	`created_by` text,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	FOREIGN KEY (`exercise_id`) REFERENCES `exercises`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`created_by`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "daily_challenges_status_check" CHECK("daily_challenges"."status" in ('draft', 'published', 'archived')),
	CONSTRAINT "daily_challenges_participants_check" CHECK("daily_challenges"."participants" >= 0),
	CONSTRAINT "daily_challenges_xp_check" CHECK("daily_challenges"."xp" >= 0)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `daily_challenges_date_unique` ON `daily_challenges` (`date`);--> statement-breakpoint
CREATE INDEX `daily_challenges_status_idx` ON `daily_challenges` (`status`);--> statement-breakpoint
CREATE INDEX `daily_challenges_exercise_idx` ON `daily_challenges` (`exercise_id`);--> statement-breakpoint
CREATE INDEX `daily_challenges_created_by_idx` ON `daily_challenges` (`created_by`);--> statement-breakpoint
CREATE TABLE `exercises` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`subject` text NOT NULL,
	`tag` text,
	`source` text,
	`level` text,
	`stars` integer DEFAULT 1 NOT NULL,
	`minutes` integer,
	`equation` text,
	`teaser` text,
	`statement` text,
	`hint` text,
	`solution` text DEFAULT '[]' NOT NULL,
	`answer` text,
	`solves` integer DEFAULT 0 NOT NULL,
	`verified` integer DEFAULT false NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`published_at` text,
	`created_by` text,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	FOREIGN KEY (`created_by`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "exercises_subject_check" CHECK("exercises"."subject" in ('Maths', 'Physique', 'Informatique')),
	CONSTRAINT "exercises_level_check" CHECK("exercises"."level" is null or "exercises"."level" in ('MPSI', 'MP2I', 'PCSI', 'MP', 'MP*', 'MPI', 'MPI*', 'PC', 'PC*', 'PSI', 'PSI*')),
	CONSTRAINT "exercises_status_check" CHECK("exercises"."status" in ('draft', 'published', 'archived')),
	CONSTRAINT "exercises_stars_check" CHECK("exercises"."stars" between 1 and 5),
	CONSTRAINT "exercises_minutes_check" CHECK("exercises"."minutes" is null or "exercises"."minutes" >= 0),
	CONSTRAINT "exercises_solves_check" CHECK("exercises"."solves" >= 0)
);
--> statement-breakpoint
CREATE INDEX `exercises_subject_idx` ON `exercises` (`subject`);--> statement-breakpoint
CREATE INDEX `exercises_level_idx` ON `exercises` (`level`);--> statement-breakpoint
CREATE INDEX `exercises_stars_idx` ON `exercises` (`stars`);--> statement-breakpoint
CREATE INDEX `exercises_status_idx` ON `exercises` (`status`);--> statement-breakpoint
CREATE INDEX `exercises_created_by_idx` ON `exercises` (`created_by`);--> statement-breakpoint
CREATE TABLE `papers` (
	`id` text PRIMARY KEY NOT NULL,
	`school` text NOT NULL,
	`short` text,
	`year` integer NOT NULL,
	`subject` text NOT NULL,
	`title` text NOT NULL,
	`track` text,
	`duration` text,
	`difficulty` integer,
	`parts` text,
	`hot` integer DEFAULT false NOT NULL,
	`correction` integer DEFAULT false NOT NULL,
	`color` text,
	`pdf_url` text,
	`content` text,
	`correction_content` text,
	`status` text DEFAULT 'published' NOT NULL,
	`published_at` text,
	`created_by` text,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	FOREIGN KEY (`created_by`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "papers_school_check" CHECK("papers"."school" in ('X/ENS', 'Mines-Ponts', 'Centrale', 'CCINP', 'e3a')),
	CONSTRAINT "papers_subject_check" CHECK("papers"."subject" in ('Maths', 'Physique', 'Informatique')),
	CONSTRAINT "papers_status_check" CHECK("papers"."status" in ('draft', 'published', 'archived')),
	CONSTRAINT "papers_year_check" CHECK("papers"."year" between 1900 and 2100),
	CONSTRAINT "papers_difficulty_check" CHECK("papers"."difficulty" is null or "papers"."difficulty" between 1 and 5),
	CONSTRAINT "papers_content_size_check" CHECK("papers"."content" is null or length(cast("papers"."content" as blob)) < 1900000),
	CONSTRAINT "papers_correction_content_size_check" CHECK("papers"."correction_content" is null or length(cast("papers"."correction_content" as blob)) < 1900000)
);
--> statement-breakpoint
CREATE INDEX `papers_school_idx` ON `papers` (`school`);--> statement-breakpoint
CREATE INDEX `papers_subject_idx` ON `papers` (`subject`);--> statement-breakpoint
CREATE INDEX `papers_year_idx` ON `papers` (`year`);--> statement-breakpoint
CREATE INDEX `papers_status_idx` ON `papers` (`status`);--> statement-breakpoint
CREATE INDEX `papers_track_idx` ON `papers` (`track`);--> statement-breakpoint
CREATE INDEX `papers_created_by_idx` ON `papers` (`created_by`);--> statement-breakpoint
CREATE TABLE `forum_replies` (
	`id` text PRIMARY KEY DEFAULT (lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' || substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) || substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6)))) NOT NULL,
	`thread_id` text NOT NULL,
	`author_id` text,
	`author_name` text,
	`author_grade` text,
	`author_initials` text,
	`avatar_color` text,
	`body` text NOT NULL,
	`upvotes` integer DEFAULT 0 NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	FOREIGN KEY (`thread_id`) REFERENCES `forum_threads`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`author_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "forum_replies_status_check" CHECK("forum_replies"."status" in ('published', 'hidden', 'deleted')),
	CONSTRAINT "forum_replies_upvotes_check" CHECK("forum_replies"."upvotes" >= 0)
);
--> statement-breakpoint
CREATE INDEX `forum_replies_thread_idx` ON `forum_replies` (`thread_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `forum_replies_created_at_idx` ON `forum_replies` (`created_at`);--> statement-breakpoint
CREATE INDEX `forum_replies_author_id_idx` ON `forum_replies` (`author_id`);--> statement-breakpoint
CREATE TABLE `forum_threads` (
	`id` text PRIMARY KEY DEFAULT (lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' || substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) || substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6)))) NOT NULL,
	`author_id` text,
	`author_name` text,
	`author_grade` text,
	`author_initials` text,
	`avatar_color` text,
	`excerpt` text,
	`title` text NOT NULL,
	`body` text NOT NULL,
	`category` text NOT NULL,
	`tags` text DEFAULT '[]' NOT NULL,
	`pinned` integer DEFAULT false NOT NULL,
	`locked` integer DEFAULT false NOT NULL,
	`views` integer DEFAULT 0 NOT NULL,
	`upvotes` integer DEFAULT 0 NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	FOREIGN KEY (`author_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE set null,
	CONSTRAINT "forum_threads_category_check" CHECK("forum_threads"."category" in ('Maths', 'Physique', 'Informatique', 'Concours', 'Méthode')),
	CONSTRAINT "forum_threads_status_check" CHECK("forum_threads"."status" in ('published', 'hidden', 'deleted')),
	CONSTRAINT "forum_threads_views_check" CHECK("forum_threads"."views" >= 0),
	CONSTRAINT "forum_threads_upvotes_check" CHECK("forum_threads"."upvotes" >= 0)
);
--> statement-breakpoint
CREATE INDEX `forum_threads_category_idx` ON `forum_threads` (`category`);--> statement-breakpoint
CREATE INDEX `forum_threads_status_idx` ON `forum_threads` (`status`);--> statement-breakpoint
CREATE INDEX `forum_threads_created_at_idx` ON `forum_threads` (`created_at`);--> statement-breakpoint
CREATE INDEX `forum_threads_pinned_idx` ON `forum_threads` (`pinned`) WHERE "forum_threads"."pinned" = 1;--> statement-breakpoint
CREATE INDEX `forum_threads_author_id_idx` ON `forum_threads` (`author_id`);--> statement-breakpoint
CREATE TABLE `newsletter_subscribers` (
	`id` text PRIMARY KEY DEFAULT (lower(hex(randomblob(4))) || '-' || lower(hex(randomblob(2))) || '-4' || substr(lower(hex(randomblob(2))), 2) || '-' || substr('89ab', abs(random()) % 4 + 1, 1) || substr(lower(hex(randomblob(2))), 2) || '-' || lower(hex(randomblob(6)))) NOT NULL,
	`email` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`source` text,
	`confirmed_at` text,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	CONSTRAINT "newsletter_subscribers_status_check" CHECK("newsletter_subscribers"."status" in ('pending', 'confirmed', 'unsubscribed'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `newsletter_subscribers_email_unique` ON `newsletter_subscribers` (`email`);--> statement-breakpoint
CREATE TABLE `challenge_completions` (
	`user_id` text NOT NULL,
	`challenge_date` text NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	PRIMARY KEY(`user_id`, `challenge_date`),
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `challenge_completions_user_idx` ON `challenge_completions` (`user_id`,`challenge_date`);--> statement-breakpoint
CREATE TABLE `user_completed` (
	`user_id` text NOT NULL,
	`item_id` text NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	PRIMARY KEY(`user_id`, `item_id`),
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `user_completed_user_idx` ON `user_completed` (`user_id`);--> statement-breakpoint
CREATE TABLE `user_likes` (
	`user_id` text NOT NULL,
	`target_type` text NOT NULL,
	`target_id` text NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	PRIMARY KEY(`user_id`, `target_type`, `target_id`),
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "user_likes_target_type_check" CHECK("user_likes"."target_type" in ('thread', 'reply'))
);
--> statement-breakpoint
CREATE INDEX `user_likes_user_idx` ON `user_likes` (`user_id`);--> statement-breakpoint
CREATE INDEX `user_likes_target_idx` ON `user_likes` (`target_type`,`target_id`);--> statement-breakpoint
CREATE TABLE `user_saves` (
	`user_id` text NOT NULL,
	`item_type` text NOT NULL,
	`item_id` text NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	PRIMARY KEY(`user_id`, `item_type`, `item_id`),
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "user_saves_item_type_check" CHECK("user_saves"."item_type" in ('course', 'exercise'))
);
--> statement-breakpoint
CREATE INDEX `user_saves_user_idx` ON `user_saves` (`user_id`);