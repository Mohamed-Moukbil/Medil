import "server-only";

import { and, eq } from "drizzle-orm";

import { userSaves } from "@/db/schema";
import { getSessionUser } from "@/lib/auth/session";
import { getDb } from "@/lib/db";
import type { SaveItemType } from "@/lib/personal/actions";

/**
 * Identifiants sauvegardés par l’utilisateur courant pour un type donné.
 *
 * Utilisé par les grandes listes (exercices, problèmes) pour initialiser
 * l’état des boutons de sauvegarde en une seule requête au lieu de laisser
 * chaque carte interroger le serveur au montage.
 */
export async function getSavedItemIds(itemType: SaveItemType): Promise<string[]> {
  try {
    const user = await getSessionUser();
    if (!user) return [];

    const db = await getDb();
    if (!db) return [];

    const rows = await db
      .select({ itemId: userSaves.itemId })
      .from(userSaves)
      .where(and(eq(userSaves.userId, user.id), eq(userSaves.itemType, itemType)));

    return rows.map((row) => row.itemId);
  } catch (error) {
    console.error("[medil] saved ids:", error);
    return [];
  }
}
