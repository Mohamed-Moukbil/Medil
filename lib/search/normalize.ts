/**
 * Shared search normalization for both the local editorial fallback and the
 * D1 FTS5 path.
 *
 * SQLite's FTS5 tokenizer (`unicode61 remove_diacritics 2`) already folds
 * accents and case, but normalizing in JS keeps query behaviour identical on
 * both paths and makes prefix tokens safe to quote.
 */
export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Builds a safe FTS5 MATCH query from user input: every normalized token is
 * quoted and treated as a prefix, so punctuation such as `*`, `"` or `-`
 * cannot change the query syntax.
 */
export function toFts5Query(value: string): string {
  const tokens = normalizeSearch(value)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

  return tokens.map((token) => `"${token.replace(/"/g, '""')}"*`).join(" ");
}
