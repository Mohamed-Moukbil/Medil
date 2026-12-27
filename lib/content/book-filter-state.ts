/**
 * État des filtres de la bibliothèque de livres (`/bibliotheque`).
 *
 * Trois facettes : le type d’ouvrage, la matière et la filière. Les valeurs
 * d’une même facette sont combinées avec un OU, les facettes avec un ET.
 * Les classes étoile sont repliées sur leur filière parente.
 *
 * Cette taxonomie est propre aux livres : elle couvre toutes les filières
 * CPGE présentes dans la bibliothèque (scientifiques, économiques, TSI…),
 * pas seulement les filières des cours en ligne.
 */

export const BOOK_KIND_IDS = [
  "cours",
  "exercices",
  "oraux",
  "fiches",
  "guides",
] as const;
export type BookKind = (typeof BOOK_KIND_IDS)[number];

export type BookKindMeta = {
  id: BookKind;
  label: string;
  shortLabel: string;
};

export const BOOK_KINDS: readonly BookKindMeta[] = [
  { id: "cours", label: "Cours & tout-en-un", shortLabel: "Cours" },
  { id: "exercices", label: "Exercices & méthodes", shortLabel: "Exercices" },
  { id: "oraux", label: "Oraux & concours", shortLabel: "Oraux" },
  { id: "fiches", label: "Fiches & mémentos", shortLabel: "Fiches" },
  { id: "guides", label: "Guides & orientation", shortLabel: "Guides" },
];

export function getBookKind(id: BookKind) {
  return BOOK_KINDS.find((kind) => kind.id === id) ?? null;
}

export const BOOK_SUBJECTS = [
  "Maths",
  "Physique",
  "Chimie",
  "Informatique",
  "Sciences de l'ingénieur",
  "Anglais",
  "Sciences humaines et culture",
  "Méthodes et orientation",
] as const;
export type BookSubject = (typeof BOOK_SUBJECTS)[number];

/**
 * Filières couvertes par la bibliothèque, sans les classes étoile : les
 * programmes des classes étoile sont ceux de leur filière parente.
 */
export const BOOK_LEVELS = [
  "MPSI",
  "MP2I",
  "PCSI",
  "PTSI",
  "BCPST",
  "ECS",
  "ECE",
  "ECG",
  "TSI",
  "MP",
  "MPI",
  "PC",
  "PSI",
  "PT",
] as const;
export type BookLevel = (typeof BOOK_LEVELS)[number];

export type BookFilterItem = {
  kind: BookKind;
  subject: BookSubject;
  levels: readonly BookLevel[];
  search?: string;
};

export type BookFilters = {
  kinds: BookKind[];
  subjects: BookSubject[];
  levels: BookLevel[];
  q: string;
};

export const EMPTY_BOOK_FILTERS: BookFilters = {
  kinds: [],
  subjects: [],
  levels: [],
  q: "",
};

export function normalizeBookSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function matchesBookFilterItem(item: BookFilterItem, filters: BookFilters) {
  if (filters.kinds.length > 0 && !filters.kinds.includes(item.kind)) return false;
  if (filters.subjects.length > 0 && !filters.subjects.includes(item.subject)) return false;
  if (filters.levels.length > 0 && !filters.levels.some((level) => item.levels.includes(level))) {
    return false;
  }
  if (filters.q) {
    const query = normalizeBookSearch(filters.q);
    if (query && !(item.search ?? "").includes(query)) return false;
  }
  return true;
}

function paramValues(value: string | string[] | undefined) {
  if (!value) return [];
  return (Array.isArray(value) ? value : [value])
    .flatMap((entry) => entry.split(","))
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function foldLevel(value: string) {
  return value.replace(/\*+$/, "");
}

/** Lit les filtres depuis l’URL (`kind`, `subject`, `level`). */
export function parseBookFilters(
  params: Record<string, string | string[] | undefined> = {},
): BookFilters {
  const kinds = paramValues(params.kind);
  const subjects = paramValues(params.subject);
  const levels = paramValues(params.level);
  const qValue = Array.isArray(params.q) ? params.q[0] : params.q;

  return {
    kinds: BOOK_KIND_IDS.filter((kind) => kinds.includes(kind)),
    subjects: BOOK_SUBJECTS.filter((subject) => subjects.includes(subject)),
    levels: BOOK_LEVELS.filter((level) => levels.some((value) => foldLevel(value) === level)),
    q: qValue?.trim() ?? "",
  };
}

/** Sérialise les filtres dans l’ordre type → matière → filière. */
export function bookFilterHref(filters: BookFilters) {
  const params = new URLSearchParams();

  const kinds = BOOK_KIND_IDS.filter((kind) => filters.kinds.includes(kind));
  if (kinds.length > 0) params.set("kind", kinds.join(","));

  const subjects = BOOK_SUBJECTS.filter((subject) => filters.subjects.includes(subject));
  if (subjects.length > 0) params.set("subject", subjects.join(","));

  const levels = BOOK_LEVELS.filter((level) => filters.levels.includes(level));
  if (levels.length > 0) params.set("level", levels.join(","));
  if (filters.q) params.set("q", filters.q);

  const query = params.toString();
  return query ? `/bibliotheque?${query}` : "/bibliotheque";
}

export function countActiveBookFilters(filters: BookFilters) {
  return (
    new Set(filters.kinds).size +
    new Set(filters.subjects).size +
    new Set(filters.levels).size +
    (filters.q ? 1 : 0)
  );
}

export type BookFacetCounts = {
  byKind: { kind: BookKind; count: number }[];
  bySubject: { subject: BookSubject; count: number }[];
  byLevel: { level: BookLevel; count: number }[];
  totals: { kinds: number; subjects: number; levels: number };
};

function countFacet<T extends string>(
  items: readonly BookFilterItem[],
  baseFilters: BookFilters,
  pick: (item: BookFilterItem) => readonly T[],
) {
  const counts = new Map<T, number>();
  let total = 0;

  for (const item of items) {
    if (!matchesBookFilterItem(item, baseFilters)) continue;
    total += 1;
    for (const value of new Set(pick(item))) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }

  return { counts, total };
}

/** Compte les livres par facette en retirant la facette comptée. */
export function computeBookFacetCounts(
  items: readonly BookFilterItem[],
  filters: BookFilters,
): BookFacetCounts {
  const byKind = countFacet(items, { ...filters, kinds: [] }, (item) => [item.kind]);
  const bySubject = countFacet(items, { ...filters, subjects: [] }, (item) => [item.subject]);
  const byLevel = countFacet(items, { ...filters, levels: [] }, (item) => item.levels);

  return {
    byKind: BOOK_KIND_IDS.map((kind) => ({
      kind,
      count: byKind.counts.get(kind) ?? 0,
    })),
    bySubject: BOOK_SUBJECTS.map((subject) => ({
      subject,
      count: bySubject.counts.get(subject) ?? 0,
    })),
    byLevel: BOOK_LEVELS.map((level) => ({
      level,
      count: byLevel.counts.get(level) ?? 0,
    })),
    totals: {
      kinds: byKind.total,
      subjects: bySubject.total,
      levels: byLevel.total,
    },
  };
}

export function formatBookLevels(levels: readonly BookLevel[]) {
  if (levels.length === BOOK_LEVELS.length) return "Toutes filières";
  if (levels.length === 0) return "Filière non précisée";
  return levels.join(" · ");
}
