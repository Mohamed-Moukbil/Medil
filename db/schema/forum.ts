import { sql } from "drizzle-orm";
import { check, index, integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

import { user } from "./auth";
import { createdAtColumn, updatedAtColumn, uuidDefault } from "./columns";

const FORUM_CATEGORIES = ["Maths", "Physique", "Informatique", "Concours", "Méthode"] as const;
const FORUM_STATUSES = ["published", "hidden", "deleted"] as const;
const CATEGORY_VALUES = FORUM_CATEGORIES.map((value) => `'${value}'`).join(", ");
const FORUM_STATUS_VALUES = FORUM_STATUSES.map((value) => `'${value}'`).join(", ");

export const forumThreads = sqliteTable(
  "forum_threads",
  {
    id: text("id").primaryKey().default(uuidDefault),
    authorId: text("author_id").references(() => user.id, { onDelete: "set null" }),
    authorName: text("author_name"),
    authorGrade: text("author_grade"),
    authorInitials: text("author_initials"),
    avatarColor: text("avatar_color"),
    excerpt: text("excerpt"),
    title: text("title").notNull(),
    body: text("body").notNull(),
    category: text("category", { enum: [...FORUM_CATEGORIES] }).notNull(),
    tags: text("tags", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    pinned: integer("pinned", { mode: "boolean" }).notNull().default(false),
    locked: integer("locked", { mode: "boolean" }).notNull().default(false),
    views: integer("views").notNull().default(0),
    upvotes: integer("upvotes").notNull().default(0),
    status: text("status", { enum: [...FORUM_STATUSES] }).notNull().default("published"),
    createdAt: createdAtColumn(),
    updatedAt: updatedAtColumn(),
  },
  (table) => [
    index("forum_threads_category_idx").on(table.category),
    index("forum_threads_status_idx").on(table.status),
    index("forum_threads_created_at_idx").on(table.createdAt),
    index("forum_threads_pinned_idx").on(table.pinned).where(sql`${table.pinned} = 1`),
    index("forum_threads_author_id_idx").on(table.authorId),
    check("forum_threads_category_check", sql`${table.category} in (${sql.raw(CATEGORY_VALUES)})`),
    check("forum_threads_status_check", sql`${table.status} in (${sql.raw(FORUM_STATUS_VALUES)})`),
    check("forum_threads_views_check", sql`${table.views} >= 0`),
    check("forum_threads_upvotes_check", sql`${table.upvotes} >= 0`),
  ],
);

export const forumReplies = sqliteTable(
  "forum_replies",
  {
    id: text("id").primaryKey().default(uuidDefault),
    threadId: text("thread_id")
      .notNull()
      .references(() => forumThreads.id, { onDelete: "cascade" }),
    authorId: text("author_id").references(() => user.id, { onDelete: "set null" }),
    authorName: text("author_name"),
    authorGrade: text("author_grade"),
    authorInitials: text("author_initials"),
    avatarColor: text("avatar_color"),
    body: text("body").notNull(),
    upvotes: integer("upvotes").notNull().default(0),
    status: text("status", { enum: [...FORUM_STATUSES] }).notNull().default("published"),
    createdAt: createdAtColumn(),
    updatedAt: updatedAtColumn(),
  },
  (table) => [
    index("forum_replies_thread_idx").on(table.threadId, table.createdAt),
    index("forum_replies_created_at_idx").on(table.createdAt),
    index("forum_replies_author_id_idx").on(table.authorId),
    check("forum_replies_status_check", sql`${table.status} in (${sql.raw(FORUM_STATUS_VALUES)})`),
    check("forum_replies_upvotes_check", sql`${table.upvotes} >= 0`),
  ],
);

/**
 * Written by the server only (service-role equivalent in the D1 path),
 * never directly from the browser.
 */
export const newsletterSubscribers = sqliteTable(
  "newsletter_subscribers",
  {
    id: text("id").primaryKey().default(uuidDefault),
    email: text("email").notNull(),
    status: text("status", { enum: ["pending", "confirmed", "unsubscribed"] })
      .notNull()
      .default("pending"),
    source: text("source"),
    confirmedAt: text("confirmed_at"),
    createdAt: createdAtColumn(),
  },
  (table) => [
    uniqueIndex("newsletter_subscribers_email_unique").on(table.email),
    check(
      "newsletter_subscribers_status_check",
      sql`${table.status} in ('pending', 'confirmed', 'unsubscribed')`,
    ),
  ],
);
