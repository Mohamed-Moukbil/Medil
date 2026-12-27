"use server";

import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { userSaves } from "@/db/schema";
import { getSessionUser } from "@/lib/auth/session";
import { requireDb } from "@/lib/db";

export type SaveItemType = "course" | "exercise" | "problem";

const saveSchema = z.object({
  itemType: z.enum(["course", "exercise", "problem"]),
  itemId: z.string().min(1),
  saved: z.boolean(),
});

export type SaveResult =
  | { ok: true; saved: boolean }
  | { ok: false; error: "auth" | "config" | "database" };

export async function toggleSave(input: unknown): Promise<SaveResult> {
  const parsed = saveSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "database" };

  const user = await getSessionUser();
  if (!user) return { ok: false, error: "auth" };

  let db;
  try {
    db = await requireDb();
  } catch {
    return { ok: false, error: "config" };
  }

  const { itemType, itemId, saved } = parsed.data;

  try {
    if (saved) {
      await db
        .insert(userSaves)
        .values({ userId: user.id, itemType, itemId })
        .onConflictDoNothing();
    } else {
      await db
        .delete(userSaves)
        .where(
          and(
            eq(userSaves.userId, user.id),
            eq(userSaves.itemType, itemType),
            eq(userSaves.itemId, itemId),
          ),
        );
    }
  } catch (error) {
    console.error("[medil] save:", error);
    return { ok: false, error: "database" };
  }

  return { ok: true, saved };
}

export type SaveStateResult =
  | { ok: true; authenticated: boolean; saved: boolean }
  | { ok: false; error: "config" | "database" };

/** Server-side read used by the save button to hydrate its state. */
export async function getSaveState(
  itemType: SaveItemType,
  itemId: string,
): Promise<SaveStateResult> {
  const user = await getSessionUser();
  if (!user) return { ok: true, authenticated: false, saved: false };

  let db;
  try {
    db = await requireDb();
  } catch {
    return { ok: false, error: "config" };
  }

  try {
    const [row] = await db
      .select({ itemId: userSaves.itemId })
      .from(userSaves)
      .where(
        and(
          eq(userSaves.userId, user.id),
          eq(userSaves.itemType, itemType),
          eq(userSaves.itemId, itemId),
        ),
      )
      .limit(1);
    return { ok: true, authenticated: true, saved: Boolean(row) };
  } catch (error) {
    console.error("[medil] save state:", error);
    return { ok: false, error: "database" };
  }
}
