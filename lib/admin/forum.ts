import "server-only";

import { asc, count, desc, getTableColumns, eq } from "drizzle-orm";

import { forumReplies, forumThreads } from "@/db/schema";
import { getDb } from "@/lib/db";
import { mapReplyRow, mapThreadDb, toSnakeRecord } from "@/lib/content/mappers";
import type {
  ForumReply,
  ForumReplyRow,
  ForumThread,
} from "@/lib/content/types";

export type AdminForumData = {
  threads: ForumThread[];
  repliesByThread: Map<string, ForumReply[]>;
};

/**
 * Admin-only forum read model.
 *
 * The public helpers in `lib/content/public.ts` only return published rows and
 * are cached. Moderation needs every status (including hidden threads) and
 * must always read fresh data.
 */
export async function getAdminForumData(): Promise<AdminForumData> {
  const db = await getDb();
  if (!db) return { threads: [], repliesByThread: new Map() };

  try {
    const [rows, repliesRows] = await Promise.all([
      db
        .select({
          ...getTableColumns(forumThreads),
          replyCount: count(forumReplies.id),
        })
        .from(forumThreads)
        .leftJoin(forumReplies, eq(forumReplies.threadId, forumThreads.id))
        .groupBy(forumThreads.id)
        .orderBy(desc(forumThreads.pinned), desc(forumThreads.createdAt)),
      db.select().from(forumReplies).orderBy(asc(forumReplies.createdAt)),
    ]);

    const threads = rows.map((row) =>
      mapThreadDb(row as unknown as Record<string, unknown>, row.replyCount),
    );
    const replies = repliesRows.map((row) =>
      mapReplyRow(toSnakeRecord(row) as unknown as ForumReplyRow),
    );

    const repliesByThread = new Map<string, ForumReply[]>();
    for (const reply of replies) {
      const list = repliesByThread.get(reply.threadId);
      if (list) {
        list.push(reply);
      } else {
        repliesByThread.set(reply.threadId, [reply]);
      }
    }

    return { threads, repliesByThread };
  } catch (error) {
    console.error("[admin] forum data:", error);
    return { threads: [], repliesByThread: new Map() };
  }
}

export async function getAdminForumThreadCount(): Promise<number> {
  const db = await getDb();
  if (!db) return 0;

  try {
    const [row] = await db.select({ value: count() }).from(forumThreads);
    return row?.value ?? 0;
  } catch (error) {
    console.error("[admin] forum thread count:", error);
    return 0;
  }
}
