import "server-only";

import { mapReplyRow, mapThreadRow } from "@/lib/content/mappers";
import type {
  ForumReply,
  ForumReplyRow,
  ForumThread,
  ForumThreadRow,
} from "@/lib/content/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export type AdminForumData = {
  threads: ForumThread[];
  repliesByThread: Map<string, ForumReply[]>;
};

/**
 * Admin-only forum read model.
 *
 * The public helpers in `lib/content/public.ts` only return published rows and
 * are cached. Moderation needs every status (including hidden threads) and
 * must always read fresh data, so this uses the authenticated server client
 * and the admin RLS policies instead.
 */
export async function getAdminForumData(): Promise<AdminForumData> {
  if (!isSupabaseConfigured()) {
    return { threads: [], repliesByThread: new Map() };
  }

  const supabase = await createClient();

  const [threadsResult, repliesResult] = await Promise.all([
    supabase
      .from("forum_threads")
      .select("*, forum_replies(count)")
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("forum_replies")
      .select("*")
      .order("created_at", { ascending: true }),
  ]);

  if (threadsResult.error) {
    console.error("[admin] forum threads:", threadsResult.error);
  }
  if (repliesResult.error) {
    console.error("[admin] forum replies:", repliesResult.error);
  }

  const threads = ((threadsResult.data ?? []) as unknown as ForumThreadRow[]).map(mapThreadRow);
  const replies = ((repliesResult.data ?? []) as unknown as ForumReplyRow[]).map(mapReplyRow);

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
}

export async function getAdminForumThreadCount(): Promise<number> {
  if (!isSupabaseConfigured()) return 0;

  const supabase = await createClient();
  const { count, error } = await supabase
    .from("forum_threads")
    .select("*", { count: "exact", head: true });

  if (error) {
    console.error("[admin] forum thread count:", error);
    return 0;
  }

  return count ?? 0;
}
