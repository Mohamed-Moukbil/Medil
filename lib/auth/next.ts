const AUTH_PATHS = ["/connexion", "/inscription"];

/**
 * Keeps post-auth redirects on this origin and avoids bouncing an already
 * authenticated user between the login and signup pages.
 */
export function safeNextPath(value: string | null | undefined, fallback = "/profil"): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }

  const pathname = value.split(/[?#]/, 1)[0];
  if (AUTH_PATHS.includes(pathname)) return fallback;

  return value;
}
