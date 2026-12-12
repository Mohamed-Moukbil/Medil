import "server-only";

import type { R2Bucket } from "@cloudflare/workers-types";
import { drizzle, type DrizzleD1Database } from "drizzle-orm/d1";

import * as schema from "@/db/schema";
import { getRuntimeEnv } from "@/lib/env";

export type Database = DrizzleD1Database<typeof schema>;

let cached: Database | null | undefined;

/**
 * Drizzle client over the `DB` D1 binding.
 *
 * Returns null when the app is running outside Workers (for example during a
 * static build without Wrangler bindings) so callers can fall back to local
 * editorial content instead of crashing.
 */
export async function getDb(): Promise<Database | null> {
  if (cached !== undefined) return cached;

  const env = await getRuntimeEnv();
  if (!env.DB) {
    cached = null;
    return null;
  }

  cached = drizzle(env.DB, { schema });
  return cached;
}

export async function requireDb(): Promise<Database> {
  const db = await getDb();
  if (!db) throw new Error("La base D1 (binding DB) n’est pas configurée.");
  return db;
}

export async function getFilesBucket(): Promise<R2Bucket | null> {
  const env = await getRuntimeEnv();
  return env.FILES ?? null;
}
