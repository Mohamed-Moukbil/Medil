import { normalizeSearch } from "./normalize";

/**
 * Shared relevance scoring for every search source.
 *
 * The editorial fallback, the static content index and D1 FTS results all use
 * this scoring so that one query produces the same ordering whether it runs
 * against SQLite, the local fallback or the in-memory static index.
 */

export type SearchMatchDocument = {
  title: string;
  meta?: string | null;
  body?: string | null;
};

export type NormalizedSearchDocument = {
  title: string;
  meta: string;
  haystack: string;
};

export function tokenizeSearchQuery(query: string): string[] {
  return normalizeSearch(query)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

export function normalizeSearchDocument(document: SearchMatchDocument): NormalizedSearchDocument {
  const title = normalizeSearch(document.title);
  const meta = normalizeSearch(document.meta ?? "");
  const body = normalizeSearch(document.body ?? "");

  return {
    title,
    meta,
    haystack: `${title} ${meta} ${body}`,
  };
}

/**
 * Scores a normalized document against a raw user query.
 *
 * Returns `null` when any query token is missing from the document. A phrase
 * match in the title ranks above a title token match, then a meta or body
 * phrase match, then a token-only match. This keeps searching useful for
 * multi-word queries such as « CCINP 2025 » or « maths PCSI ».
 */
export function scoreNormalizedSearchDocument(
  document: NormalizedSearchDocument,
  query: string,
): number | null {
  const normalizedQuery = normalizeSearch(query.trim()).replace(/\s+/g, " ").trim();
  if (!normalizedQuery) return null;

  const tokens = normalizedQuery.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (tokens.length === 0) return null;
  if (!tokens.every((token) => document.haystack.includes(token))) return null;

  let score = 0.5;

  const titleAndMeta = `${document.title} ${document.meta}`;
  if (document.haystack.includes(normalizedQuery)) score = Math.max(score, 1);
  if (tokens.every((token) => titleAndMeta.includes(token))) score = Math.max(score, 1.1);
  if (document.meta.includes(normalizedQuery)) score = Math.max(score, 1.15);
  if (tokens.every((token) => document.title.includes(token))) score = Math.max(score, 1.4);
  if (document.title.includes(normalizedQuery)) score = Math.max(score, 1.8);
  if (document.title.startsWith(normalizedQuery)) score = Math.max(score, 2);
  if (document.title === normalizedQuery) score = Math.max(score, 2.2);

  return score;
}

export function scoreSearchMatch(document: SearchMatchDocument, query: string): number | null {
  return scoreNormalizedSearchDocument(normalizeSearchDocument(document), query);
}
