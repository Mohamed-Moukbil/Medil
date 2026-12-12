/**
 * Canonical public origin for metadata, auth callbacks and public file URLs.
 *
 * `NEXT_PUBLIC_SITE_URL` is inlined by Next.js for both the server and the
 * browser. The production fallback keeps auth redirects correct if a deploy
 * forgets to set the variable.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }

  return process.env.NODE_ENV === "production" ? "https://medil.io" : "http://localhost:3000";
}

/** Public base URL for objects stored in the R2 `FILES` bucket. */
export function getFilesPublicUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_FILES_URL?.trim() || process.env.FILES_PUBLIC_URL?.trim();
  return (configured || "https://files.medil.io").replace(/\/$/, "");
}
