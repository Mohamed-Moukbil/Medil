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
    // Next.js throws a DynamicServerError when `headers()`/`cookies()` are
    // used during static prerendering. Swallowing it makes the route look
    // static and later requests fail with "Page changed from static to
    // dynamic at runtime" (turning auth redirects into 500s). Rethrow it so
    // Next correctly renders the route dynamically.
    const digest = (error as { digest?: unknown } | null)?.digest;
    if (typeof digest === "string" && digest.startsWith("DYNAMIC_SERVER_USAGE")) {
      throw error;
    }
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
