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

async function resolveAuthSession() {
  try {
    const auth = await getAuth();
    const session = await auth.api.getSession({ headers: await headers() });
    return { session, error: null as unknown };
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
    return { session: null, error };
  }
}

/**
 * Reads the Better Auth session from the request cookies.
 *
 * Authentication is optional for public pages, so configuration errors (for
 * example a build without D1) resolve to null instead of crashing the page.
 */
export async function getAuthSession() {
  const { session } = await resolveAuthSession();
  return session;
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const { session } = await resolveAuthSession();
  return (session?.user as SessionUser | undefined) ?? null;
}

/**
 * Same as `getSessionUser`, but tells the caller whether the lookup itself
 * failed (config/network/D1) instead of collapsing that into "logged out".
 * Pages that gate on auth can show a retry state instead of bouncing to login.
 */
export async function getSessionUserResult(): Promise<{
  user: SessionUser | null;
  error: unknown;
}> {
  const { session, error } = await resolveAuthSession();
  return {
    user: (session?.user as SessionUser | undefined) ?? null,
    error: session ? null : error,
  };
}
