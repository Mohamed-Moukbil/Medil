import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { authCreatedAtColumn, authUpdatedAtColumn } from "./columns";

/**
 * Better Auth core tables for D1.
 *
 * Column property names stay camelCase because that is what the Better Auth
 * Drizzle adapter looks up at runtime; the SQL column names are snake_case,
 * matching the schema Better Auth generates for SQLite.
 *
 * `profiles` from the Supabase schema is merged into `user`: is_admin, grade
 * and avatar_url live on the same row as the auth account.
 */

export const user = sqliteTable(
  "user",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    emailVerified: integer("email_verified", { mode: "boolean" }).notNull().default(false),
    image: text("image"),
    createdAt: authCreatedAtColumn(),
    updatedAt: authUpdatedAtColumn(),

    // Former public.profiles columns.
    isAdmin: integer("is_admin", { mode: "boolean" }).notNull().default(false),
    grade: text("grade"),
    avatarUrl: text("avatar_url"),
  },
  (table) => [index("user_is_admin_idx").on(table.isAdmin)],
);

export const session = sqliteTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: authCreatedAtColumn(),
    updatedAt: authUpdatedAtColumn(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [
    index("session_user_id_idx").on(table.userId),
    index("session_expires_at_idx").on(table.expiresAt),
  ],
);

export const account = sqliteTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: integer("access_token_expires_at", { mode: "timestamp_ms" }),
    refreshTokenExpiresAt: integer("refresh_token_expires_at", { mode: "timestamp_ms" }),
    scope: text("scope"),
    password: text("password"),
    createdAt: authCreatedAtColumn(),
    updatedAt: authUpdatedAtColumn(),
  },
  (table) => [
    index("account_user_id_idx").on(table.userId),
    index("account_provider_account_idx").on(table.providerId, table.accountId),
  ],
);

export const verification = sqliteTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    createdAt: authCreatedAtColumn(),
    updatedAt: authUpdatedAtColumn(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);
