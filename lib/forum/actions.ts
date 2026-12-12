"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";

import { forumReplies, forumThreads, userLikes } from "@/db/schema";
import { getSessionUser } from "@/lib/auth/session";
import { requireDb, type Database } from "@/lib/db";
import type { ForumCategory } from "@/lib/content/types";

const categories = ["Maths", "Physique", "Informatique", "Concours", "Méthode"] as const;

const threadSchema = z.object({
  title: z.string().trim().min(8).max(120),
  body: z.string().trim().min(20).max(4000),
  category: z.enum(categories),
  tags: z.string().trim().max(200).optional(),
});

const replySchema = z.object({
  threadId: z.string().min(1),
  body: z.string().trim().min(2).max(4000),
});

export type ForumActionResult =
  | { ok: true; id: string }
  | { ok: false; error: "auth" | "config" | "database" | "locked" | "validation"; message?: string };

type DbResult =
  | { ok: true; db: Database }
  | { ok: false; error: "config" };

async function getDbOrError(): Promise<DbResult> {
  try {
    return { ok: true, db: await requireDb() };
  } catch {
    return { ok: false, error: "config" };
  }
}

function parseTags(value: string | undefined) {
  return (value ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, 5);
}

function displayName(user: NonNullable<Awaited<ReturnType<typeof getSessionUser>>>): string {
  return (
    user.name?.trim() ||
    user.email?.split("@")[0] ||
    "Taupin MEDIL"
  );
}

export async function createThread(input: unknown): Promise<ForumActionResult> {
  const parsed = threadSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "validation", message: "Vérifie le titre et le contenu." };
  }

  const user = await getSessionUser();
  if (!user) return { ok: false, error: "auth" };

  const database = await getDbOrError();
  if (!database.ok) return database;

  try {
    const [row] = await database.db
      .insert(forumThreads)
      .values({
        authorId: user.id,
        authorName: displayName(user),
        authorGrade: user.grade || null,
        authorInitials: null,
        avatarColor: "lime",
        excerpt: parsed.data.body.slice(0, 160),
        title: parsed.data.title,
        body: parsed.data.body,
        category: parsed.data.category as ForumCategory,
        tags: parseTags(parsed.data.tags),
        status: "published",
      })
      .returning({ id: forumThreads.id });

    if (!row) {
      return { ok: false, error: "database" };
    }

    try { revalidatePath("/forum"); } catch {}
    try { updateTag("forum"); } catch {}
    return { ok: true, id: row.id };
  } catch (error) {
    console.error("[medil] createThread:", error);
    return { ok: false, error: "database" };
  }
}

export async function createReply(input: unknown): Promise<ForumActionResult> {
  const parsed = replySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "validation", message: "La réponse est trop courte." };
  }

  const user = await getSessionUser();
  if (!user) return { ok: false, error: "auth" };

  const database = await getDbOrError();
  if (!database.ok) return database;

  try {
    const [thread] = await database.db
      .select({ id: forumThreads.id, locked: forumThreads.locked, status: forumThreads.status })
      .from(forumThreads)
      .where(eq(forumThreads.id, parsed.data.threadId))
      .limit(1);

    if (!thread || thread.status !== "published") {
      return { ok: false, error: "database", message: "Discussion introuvable." };
    }
    if (thread.locked) {
      return { ok: false, error: "locked", message: "Cette discussion est verrouillée." };
    }

    const [row] = await database.db
      .insert(forumReplies)
      .values({
        threadId: parsed.data.threadId,
        authorId: user.id,
        authorName: displayName(user),
        authorGrade: user.grade || null,
        avatarColor: "lime",
        body: parsed.data.body,
        status: "published",
      })
      .returning({ id: forumReplies.id });

    if (!row) {
      return { ok: false, error: "database" };
    }

    try { revalidatePath(`/forum/${parsed.data.threadId}`); } catch {}
    try { revalidatePath("/forum"); } catch {}
    try { updateTag("forum"); } catch {}
    return { ok: true, id: row.id };
  } catch (error) {
    console.error("[medil] createReply:", error);
    return { ok: false, error: "database" };
  }
}

export type LikeResult =
  | { ok: true; liked: boolean; count: number }
  | { ok: false; error: "auth" | "config" | "database" };

export async function toggleThreadLike(threadId: string): Promise<LikeResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: "auth" };

  const database = await getDbOrError();
  if (!database.ok) return database;

  try {
    const [existing] = await database.db
      .select({ userId: userLikes.userId })
      .from(userLikes)
      .where(
        and(
          eq(userLikes.userId, user.id),
          eq(userLikes.targetType, "thread"),
          eq(userLikes.targetId, threadId),
        ),
      )
      .limit(1);

    if (existing) {
      await database.db
        .delete(userLikes)
        .where(
          and(
            eq(userLikes.userId, user.id),
            eq(userLikes.targetType, "thread"),
            eq(userLikes.targetId, threadId),
          ),
        );
    } else {
      await database.db
        .insert(userLikes)
        .values({ userId: user.id, targetType: "thread", targetId: threadId })
        .onConflictDoNothing();
    }

    const [threadRow] = await database.db
      .select({ upvotes: forumThreads.upvotes })
      .from(forumThreads)
      .where(eq(forumThreads.id, threadId))
      .limit(1);

    try { updateTag("forum"); } catch {}
    try { revalidatePath(`/forum/${threadId}`); } catch {}
    return { ok: true, liked: !existing, count: threadRow?.upvotes ?? 0 };
  } catch (error) {
    console.error("[medil] toggleThreadLike:", error);
    return { ok: false, error: "database" };
  }
}

export async function toggleReplyLike(replyId: string): Promise<LikeResult> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: "auth" };

  const database = await getDbOrError();
  if (!database.ok) return database;

  try {
    const [reply] = await database.db
      .select({ threadId: forumReplies.threadId })
      .from(forumReplies)
      .where(eq(forumReplies.id, replyId))
      .limit(1);

    const [existing] = await database.db
      .select({ userId: userLikes.userId })
      .from(userLikes)
      .where(
        and(
          eq(userLikes.userId, user.id),
          eq(userLikes.targetType, "reply"),
          eq(userLikes.targetId, replyId),
        ),
      )
      .limit(1);

    if (existing) {
      await database.db
        .delete(userLikes)
        .where(
          and(
            eq(userLikes.userId, user.id),
            eq(userLikes.targetType, "reply"),
            eq(userLikes.targetId, replyId),
          ),
        );
    } else {
      await database.db
        .insert(userLikes)
        .values({ userId: user.id, targetType: "reply", targetId: replyId })
        .onConflictDoNothing();
    }

    const [replyRow] = await database.db
      .select({ upvotes: forumReplies.upvotes })
      .from(forumReplies)
      .where(eq(forumReplies.id, replyId))
      .limit(1);

    try { updateTag("forum"); } catch {}
    if (reply?.threadId) {
      try { revalidatePath(`/forum/${reply.threadId}`); } catch {}
    }
    return { ok: true, liked: !existing, count: replyRow?.upvotes ?? 0 };
  } catch (error) {
    console.error("[medil] toggleReplyLike:", error);
    return { ok: false, error: "database" };
  }
}
