import { sqliteView, text } from "drizzle-orm/sqlite-core";

/**
 * FTS5 virtual table created by `drizzle/migrations/*_fts_search.sql`.
 *
 * It is declared as an existing Drizzle view so application code can query it
 * with the normal typed builder while drizzle-kit leaves its DDL alone.
 * Ranking is done in SQL with `bm25(search_content, ...)`.
 *
 * Tokenizer: unicode61 remove_diacritics 2, so "reduction" matches
 * "réduction" without the pg_trgm/unaccent extensions used by Supabase.
 */
export const searchContent = sqliteView("search_content", {
  resultType: text("result_type"),
  resultId: text("result_id"),
  title: text("title"),
  meta: text("meta"),
  body: text("body"),
}).existing();

export type SearchContentRow = {
  /**
   * Only DB-backed editorial content is indexed here. Static collections
   * (books, resources, problems, concours/écoles pages, course chapters) are
   * merged into the same result list by `lib/content/public.ts`.
   */
  resultType: "course" | "exercise" | "paper" | "thread";
  resultId: string;
  title: string;
  meta: string | null;
  body: string | null;
};
