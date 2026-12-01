export type SupabaseConfig = {
  url: string;
  anonKey: string;
};

/**
 * Returns the public Supabase config, or null when the project is not
 * connected yet. The placeholder checks let the app run (and build) before
 * .env.local has been filled in.
 */
export function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) return null;
  if (url.includes("your-project") || anonKey.includes("your-anon")) return null;
  if (!/^https?:\/\//.test(url)) return null;

  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null;
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }

  return "http://localhost:3000";
}

/**
 * Origin for browser-initiated auth flows (OAuth, signup confirmation links).
 *
 * PKCE stores its verifier in a cookie scoped to the current origin, so the
 * callback must return to that same origin. `NEXT_PUBLIC_SITE_URL` is the
 * canonical public URL and can point at production while the app runs on a
 * local port or preview host.
 */
export function getAuthRedirectOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin.replace(/\/$/, "");
  }

  return getSiteUrl();
}
