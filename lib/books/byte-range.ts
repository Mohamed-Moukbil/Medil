/**
 * Analyse de l’en-tête HTTP `Range` pour les fichiers de la bibliothèque.
 *
 * Utilisé par `/api/books/<slug>` en développement (système de fichiers) comme
 * en production (R2). Les plages multiples ne sont pas prises en charge : un
 * lecteur PDF ou DjVu ne demande qu’une seule plage à la fois.
 */

export type ByteRange = { start: number; end: number };

/**
 * Retourne `null` s’il n’y a pas de plage exploitable (réponse 200 complète),
 * `"invalid"` si la plage est mal formée ou hors bornes (réponse 416), ou les
 * bornes inclusives à lire.
 */
export function parseByteRange(
  header: string | null,
  totalSize: number,
): ByteRange | "invalid" | null {
  if (!header) return null;

  const match = /^\s*bytes=([^\s]+)\s*$/i.exec(header);
  if (!match) return null;

  const spec = match[1];
  if (spec.includes(",")) return "invalid";
  if (totalSize <= 0) return "invalid";

  const parts = /^(\d*)-(\d*)$/.exec(spec);
  if (!parts || (!parts[1] && !parts[2])) return "invalid";

  if (!parts[1]) {
    // Plage suffixaire : `bytes=-N` (les N derniers octets).
    const suffix = Number(parts[2]);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return "invalid";
    return { start: Math.max(totalSize - suffix, 0), end: totalSize - 1 };
  }

  const start = Number(parts[1]);
  if (!Number.isSafeInteger(start) || start < 0 || start >= totalSize) return "invalid";

  if (!parts[2]) {
    return { start, end: totalSize - 1 };
  }

  const requestedEnd = Number(parts[2]);
  if (!Number.isSafeInteger(requestedEnd) || requestedEnd < start) return "invalid";

  return { start, end: Math.min(requestedEnd, totalSize - 1) };
}
