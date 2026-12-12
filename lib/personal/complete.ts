"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { userCompleted } from "@/db/schema";
import { getSessionUser } from "@/lib/auth/session";
import { requireDb } from "@/lib/db";

const schema = z.object({ itemId: z.string().min(1), completed: z.boolean() });

export type CompleteResult =
  | { ok: true; completed: boolean }
  | { ok: false; error: "auth" | "config" | "database" };

export async function toggleComplete(input: unknown): Promise<CompleteResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "database" };

  const user = await getSessionUser();
  if (!user) return { ok: false, error: "auth" };

  let db;
  try {
    db = await requireDb();
  } catch {
    return { ok: false, error: "config" };
  }

  const { itemId, completed } = parsed.data;

  try {
    if (completed) {
      await db
        .insert(userCompleted)
        .values({ userId: user.id, itemId })
        .onConflictDoNothing();
    } else {
      await db
        .delete(userCompleted)
        .where(and(eq(userCompleted.userId, user.id), eq(userCompleted.itemId, itemId)));
    }
  } catch (error) {
    console.error("[medil] complete:", error);
    return { ok: false, error: "database" };
  }

  try { revalidatePath("/profil"); } catch {}
  return { ok: true, completed };
}

export type CompleteStateResult =
  | { ok: true; authenticated: boolean; completed: boolean }
  | { ok: false; error: "config" | "database" };

/** Server-side read used by the completion button to hydrate its state. */
export async function getCompleteState(itemId: string): Promise<CompleteStateResult> {
  const user = await getSessionUser();
  if (!user) return { ok: true, authenticated: false, completed: false };

  let db;
  try {
    db = await requireDb();
  } catch {
    return { ok: false, error: "config" };
  }

  try {
    const [row] = await db
      .select({ itemId: userCompleted.itemId })
      .from(userCompleted)
      .where(and(eq(userCompleted.userId, user.id), eq(userCompleted.itemId, itemId)))
      .limit(1);
    return { ok: true, authenticated: true, completed: Boolean(row) };
  } catch (error) {
    console.error("[medil] complete state:", error);
    return { ok: false, error: "database" };
  }
}
