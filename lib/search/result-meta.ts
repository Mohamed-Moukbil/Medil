import type { IconName } from "@/components/icons";
import type { SearchResult, SearchResultType } from "@/lib/content/types";

/**
 * Shared presentation metadata for every search result type.
 *
 * Hrefs are derived exclusively from the result type and id, so static
 * collections can reuse the exact same routing rules as DB-backed content.
 */

export type SearchResultTypeMeta = {
  /** Group heading shown in the search page and modal. */
  label: string;
  /** Singular noun used in accessible labels and result counts. */
  singular: string;
  icon: IconName;
};

export const SEARCH_RESULT_TYPES: readonly SearchResultType[] = [
  "course",
  "chapter",
  "exercise",
  "problem",
  "paper",
  "concours",
  "ecole",
  "book",
  "resource",
  "thread",
];

export const SEARCH_RESULT_META: Record<SearchResultType, SearchResultTypeMeta> = {
  course: { label: "Cours", singular: "Cours", icon: "book" },
  chapter: { label: "Chapitres de cours", singular: "Chapitre", icon: "layers" },
  exercise: { label: "Exercices", singular: "Exercice", icon: "target" },
  problem: { label: "Problèmes", singular: "Problème", icon: "lightbulb" },
  paper: { label: "Sujets de concours", singular: "Sujet", icon: "file" },
  concours: { label: "Concours", singular: "Concours", icon: "trophy" },
  ecole: { label: "Écoles", singular: "École", icon: "building" },
  book: { label: "Livres", singular: "Livre", icon: "book" },
  resource: { label: "Ressources", singular: "Ressource", icon: "link" },
  thread: { label: "Forum", singular: "Discussion", icon: "forum" },
};

export const POPULAR_SEARCH_QUERIES = [
  "MP2I",
  "PCSI",
  "MPI",
  "nilpotente",
  "CCINP 2025",
  "réduction",
] as const;

export function isSearchResultType(value: string | null | undefined): value is SearchResultType {
  return (
    typeof value === "string" &&
    (SEARCH_RESULT_TYPES as readonly string[]).includes(value)
  );
}

function encodeIdPath(id: string) {
  return id
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

export function searchResultHref(type: SearchResultType, id: string) {
  switch (type) {
    case "course":
    case "chapter":
      return `/cours/${encodeIdPath(id)}`;
    case "exercise":
      return `/exercices/${encodeIdPath(id)}`;
    case "paper":
      return `/concours/${encodeIdPath(id)}`;
    case "concours":
      return `/concours/${encodeIdPath(id)}`;
    case "ecole":
      return `/ecoles/${encodeIdPath(id)}`;
    case "problem":
      return `/problemes/${encodeIdPath(id)}`;
    case "book":
      return `/bibliotheque#book-${encodeURIComponent(id)}`;
    case "resource":
      return `/ressources#resource-${encodeURIComponent(id)}`;
    case "thread":
      return `/forum/${encodeIdPath(id)}`;
  }
}

export function searchResultHrefFor(result: Pick<SearchResult, "type" | "id">) {
  return searchResultHref(result.type, result.id);
}

export type SearchResultGroup = {
  type: SearchResultType;
  meta: SearchResultTypeMeta;
  results: SearchResult[];
};

/** Groups results by type in the fixed display order, omitting empty groups. */
export function groupSearchResults(results: readonly SearchResult[]): SearchResultGroup[] {
  return SEARCH_RESULT_TYPES.flatMap((type) => {
    const matching = results.filter((result) => result.type === type);
    return matching.length > 0
      ? [{ type, meta: SEARCH_RESULT_META[type], results: matching }]
      : [];
  });
}
