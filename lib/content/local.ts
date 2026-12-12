import "server-only";

import { getDb } from "@/lib/db";

export type LocalEditorial = {
  version: number;
  savedAt: string;
  courses: Array<Record<string, unknown>>;
  exercises: Array<Record<string, unknown>>;
  papers: Array<Record<string, unknown>>;
  dailyChallenge: Record<string, unknown>;
  threads: Array<Record<string, unknown>>;
};

let cached: LocalEditorial | null = null;

/**
 * Local editorial fallback.
 *
 * - `MEDIL_LOCAL_CONTENT=1` forces it everywhere, handy for UI work.
 * - In development it is used when the D1 binding is unavailable.
 * - During `next build` it keeps static pages populated when the build host
 *   has no D1 access. Set `MEDIL_BUILD_FROM_D1=1` to build from D1 instead.
 *
 * At runtime in production the database is always the source of truth.
 */
export async function getLocalEditorial(): Promise<LocalEditorial | null> {
  const forced = process.env.MEDIL_LOCAL_CONTENT === "1";
  const building = process.env.NEXT_PHASE === "phase-production-build";
  const production = process.env.NODE_ENV === "production";

  if (production && !forced) {
    if (!building || process.env.MEDIL_BUILD_FROM_D1 === "1") return null;
  }

  if (!forced) {
    const db = await getDb();
    if (db) return null;
  }

  if (!cached) {
    const loaded = await import("./fallback.json");
    cached = loaded.default as LocalEditorial;
  }

  return cached;
}
