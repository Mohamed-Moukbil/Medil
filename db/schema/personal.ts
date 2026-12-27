import { sql } from "drizzle-orm";
import { check, index, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { user } from "./auth";
import { createdAtColumn } from "./columns";

/**
 * Personal data. Supabase enforced "self only" with RLS; D1 has no RLS, so
 * every query in the application must scope these tables by user_id.
 */

export const userSaves = sqliteTable(
  "user_saves",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    itemType: text("item_type", { enum: ["course", "exercise", "problem"] }).notNull(),
    itemId: text("item_id").notNull(),
    createdAt: createdAtColumn(),
  },
  (table) => [
    primaryKey({
      columns: [table.userId, table.itemType, table.itemId],
      name: "user_saves_pk",
    }),
    index("user_saves_user_idx").on(table.userId),
    check("user_saves_item_type_check", sql`${table.itemType} in ('course', 'exercise', 'problem')`),
  ],
);

export const userCompleted = sqliteTable(
  "user_completed",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    itemId: text("item_id").notNull(),
    createdAt: createdAtColumn(),
  },
  (table) => [
    primaryKey({
      columns: [table.userId, table.itemId],
      name: "user_completed_pk",
    }),
    index("user_completed_user_idx").on(table.userId),
  ],
);

export const userLikes = sqliteTable(
  "user_likes",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    targetType: text("target_type", { enum: ["thread", "reply"] }).notNull(),
    targetId: text("target_id").notNull(),
    createdAt: createdAtColumn(),
  },
  (table) => [
    primaryKey({
      columns: [table.userId, table.targetType, table.targetId],
      name: "user_likes_pk",
    }),
    index("user_likes_user_idx").on(table.userId),
    index("user_likes_target_idx").on(table.targetType, table.targetId),
    check("user_likes_target_type_check", sql`${table.targetType} in ('thread', 'reply')`),
  ],
);

export const challengeCompletions = sqliteTable(
  "challenge_completions",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    challengeDate: text("challenge_date").notNull(),
    createdAt: createdAtColumn(),
  },
  (table) => [
    primaryKey({
      columns: [table.userId, table.challengeDate],
      name: "challenge_completions_pk",
    }),
    index("challenge_completions_user_idx").on(table.userId, table.challengeDate),
  ],
);
