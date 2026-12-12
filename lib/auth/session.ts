import "server-only";

import { headers } from "next/headers";

import { user as userTable } from "@/db/schema";
import { getAuth } from "@/lib/auth";

/**
 * The application user is the Better Auth `user` row. `profiles` from the
 * Supabase schema was merged into it, so admin/grade/avatar fields are part of
 * the session user.
 */
export type SessionUser = typeof userTable.$inferSelect;

/**
 * Reads the Better Auth session from the request cookies.
 *
 * Authentication is optional for public pages, so configuration errors (for
 * example a build without D1) resolve to null instead of crashing the page.
 */
export async function getAuthSession() {
  try {
    const auth = await getAuth();
    return await auth.api.getSession({ headers: await headers() });
  } catch (error) {
    if (process.env.NODE_ENV !== "test") {
      console.error("[medil] session:", error);
    }
    return null;
  }
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await getAuthSession();
  return (session?.user as SessionUser | undefined) ?? null;
}
