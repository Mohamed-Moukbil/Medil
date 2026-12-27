import type { Level } from "./taxonomy";

/**
 * État des filtres de la bibliothèque de cours.
 *
 * Ce module ne contient que les types et les fonctions pures nécessaires au
 * panneau de filtres côté client : il n’importe ni les données Bertault ni le
 * catalogue des sources, pour ne pas alourdir le bundle navigateur.
 *
 * Comme pour la banque de concours, les valeurs d’un même filtre sont
 * combinées avec un OU, les filtres entre eux avec un ET. Les tableaux sont
 * conservés dans l’ordre des options pour que les URLs restent stables.
 */

export const COURSE_SOURCE_IDS = ["medil"] as const;
export type CourseSourceId = (typeof COURSE_SOURCE_IDS)[number];

/** Matières ouvertes dans la bibliothèque de cours du sup. */
export const COURSE_SUBJECTS = ["Maths", "Physique", "Informatique"] as const;
export type CourseSubject = (typeof COURSE_SUBJECTS)[number];

/**
 * Filières couvertes par la bibliothèque, sans les classes étoile.
 *
 * Les programmes officiels des classes étoile sont ceux de leur filière
 * parente ; le filtre reste donc au niveau de la filière.
 */
export const COURSE_LEVELS = [
  "MPSI",
  "MP2I",
  "PCSI",
  "MP",
  "MPI",
  "PC",
  "PSI",
] as const satisfies readonly Level[];
export type CourseLevel = (typeof COURSE_LEVELS)[number];

export type CourseFilters = {
  sources: CourseSourceId[];
  subjects: CourseSubject[];
  levels: CourseLevel[];
  q: string;
};

export const EMPTY_COURSE_FILTERS: CourseFilters = {
  sources: [],
  subjects: [],
  levels: [],
  q: "",
};

export function normalizeCourseSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/** Chapitre réduit à ce qui compte pour le filtrage et les compteurs. */
export type CourseFilterItem = {
  source: CourseSourceId;
  subjects: readonly CourseSubject[];
  levels: readonly CourseLevel[];
  search?: string;
};

export function matchesCourseFilterItem(item: CourseFilterItem, filters: CourseFilters) {
  if (filters.sources.length > 0 && !filters.sources.includes(item.source)) return false;
  if (
    filters.subjects.length > 0 &&
    !filters.subjects.some((subject) => item.subjects.includes(subject))
  ) {
    return false;
  }
  if (filters.levels.length > 0 && !filters.levels.some((level) => item.levels.includes(level))) {
    return false;
  }
  if (filters.q) {
    const query = normalizeCourseSearch(filters.q);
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

/**
 * « MP* » et « MP » partagent le même programme officiel : les classes étoile
 * sont donc repliées sur leur filière pour le filtrage.
 */
function foldCourseLevel(value: string) {
  return value.replace(/\*+$/, "");
}

/**
 * Lit les filtres depuis l’URL. `provider` reste accepté comme ancien alias de
 * `source` pour ne pas casser les liens déjà partagés.
 */
export function parseCourseFilters(
  params: Record<string, string | string[] | undefined> = {},
): CourseFilters {
  const sources = [...paramValues(params.source), ...paramValues(params.provider)];
  const subjects = paramValues(params.subject);
  const levels = paramValues(params.level);
  const qValue = Array.isArray(params.q) ? params.q[0] : params.q;

  return {
    sources: COURSE_SOURCE_IDS.filter((source) => sources.includes(source)),
    subjects: COURSE_SUBJECTS.filter((subject) => subjects.includes(subject)),
    levels: COURSE_LEVELS.filter((level) =>
      levels.some((value) => foldCourseLevel(value) === level),
    ),
    q: qValue?.trim() ?? "",
  };
}

/** Sérialise les filtres dans l’ordre source → matière → niveau. */
export function courseFilterHref(filters: CourseFilters) {
  const params = new URLSearchParams();

  const sources = COURSE_SOURCE_IDS.filter((source) => filters.sources.includes(source));
  if (sources.length > 0) params.set("source", sources.join(","));

  const subjects = COURSE_SUBJECTS.filter((subject) => filters.subjects.includes(subject));
  if (subjects.length > 0) params.set("subject", subjects.join(","));

  const levels = COURSE_LEVELS.filter((level) => filters.levels.includes(level));
  if (levels.length > 0) params.set("level", levels.join(","));
  if (filters.q) params.set("q", filters.q);

  const query = params.toString();
  return query ? `/cours?${query}` : "/cours";
}

export function countActiveCourseFilters(filters: CourseFilters) {
  return (
    new Set(filters.sources).size +
    new Set(filters.subjects).size +
    new Set(filters.levels).size +
    (filters.q ? 1 : 0)
  );
}

export type CourseFacetCounts = {
  bySource: { source: CourseSourceId; count: number }[];
  bySubject: { subject: CourseSubject; count: number }[];
  byLevel: { level: CourseLevel; count: number }[];
  totals: { sources: number; subjects: number; levels: number };
};

function countFacet<T extends string>(
  items: readonly CourseFilterItem[],
  baseFilters: CourseFilters,
  pick: (item: CourseFilterItem) => readonly T[],
) {
  const counts = new Map<T, number>();
  let total = 0;

  for (const item of items) {
    if (!matchesCourseFilterItem(item, baseFilters)) continue;
    total += 1;
    for (const value of new Set(pick(item))) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }

  return { counts, total };
}

/**
 * Compte les chapitres par facette en retirant la facette comptée, comme dans
 * le panneau de filtres des concours.
 */
export function computeCourseFacetCounts(
  items: readonly CourseFilterItem[],
  filters: CourseFilters,
): CourseFacetCounts {
  const bySource = countFacet(items, { ...filters, sources: [] }, (item) => [item.source]);
  const bySubject = countFacet(items, { ...filters, subjects: [] }, (item) => item.subjects);
  const byLevel = countFacet(items, { ...filters, levels: [] }, (item) => item.levels);

  return {
    bySource: COURSE_SOURCE_IDS.map((source) => ({
      source,
      count: bySource.counts.get(source) ?? 0,
    })),
    bySubject: COURSE_SUBJECTS.map((subject) => ({
      subject,
      count: bySubject.counts.get(subject) ?? 0,
    })),
    byLevel: COURSE_LEVELS.map((level) => ({
      level,
      count: byLevel.counts.get(level) ?? 0,
    })),
    totals: {
      sources: bySource.total,
      subjects: bySubject.total,
      levels: byLevel.total,
    },
  };
}
