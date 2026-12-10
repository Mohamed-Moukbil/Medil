import { LEVELS, SUBJECTS, type Level, type Subject } from "./taxonomy";

/**
 * État des filtres de la bibliothèque d’exercices.
 *
 * Même logique que la bibliothèque de cours : les valeurs d’une même facette
 * sont combinées avec un OU, les facettes entre elles avec un ET. Ce module ne
 * dépend que de la taxonomie pour rester utilisable côté client.
 */

export type ExerciseFilterItem = {
  subject: Subject;
  level: Level | null;
};

export type ExerciseFilters = {
  subjects: Subject[];
  levels: Level[];
};

export const EMPTY_EXERCISE_FILTERS: ExerciseFilters = {
  subjects: [],
  levels: [],
};

export function matchesExerciseFilterItem(
  item: ExerciseFilterItem,
  filters: ExerciseFilters,
) {
  if (filters.subjects.length > 0 && !filters.subjects.includes(item.subject)) return false;
  if (
    filters.levels.length > 0 &&
    (!item.level || !filters.levels.includes(item.level))
  ) {
    return false;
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

/** Lit les filtres depuis l’URL. */
export function parseExerciseFilters(
  params: Record<string, string | string[] | undefined> = {},
): ExerciseFilters {
  const subjects = paramValues(params.subject);
  const levels = paramValues(params.level);

  return {
    subjects: SUBJECTS.filter((subject) => subjects.includes(subject)),
    levels: LEVELS.filter((level) => levels.includes(level)),
  };
}

/** Sérialise les filtres dans l’ordre matière → niveau. */
export function exerciseFilterHref(filters: ExerciseFilters) {
  const params = new URLSearchParams();

  const subjects = SUBJECTS.filter((subject) => filters.subjects.includes(subject));
  if (subjects.length > 0) params.set("subject", subjects.join(","));

  const levels = LEVELS.filter((level) => filters.levels.includes(level));
  if (levels.length > 0) params.set("level", levels.join(","));

  const query = params.toString();
  return query ? `/exercices?${query}` : "/exercices";
}

export function countActiveExerciseFilters(filters: ExerciseFilters) {
  return new Set(filters.subjects).size + new Set(filters.levels).size;
}

export type ExerciseFacetCounts = {
  bySubject: { subject: Subject; count: number }[];
  byLevel: { level: Level; count: number }[];
  totals: { subjects: number; levels: number };
};

function countFacet<T extends string>(
  items: readonly ExerciseFilterItem[],
  baseFilters: ExerciseFilters,
  pick: (item: ExerciseFilterItem) => readonly T[],
) {
  const counts = new Map<T, number>();
  let total = 0;

  for (const item of items) {
    if (!matchesExerciseFilterItem(item, baseFilters)) continue;
    total += 1;
    for (const value of new Set(pick(item))) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }

  return { counts, total };
}

/** Compte les exercices par facette en retirant la facette comptée. */
export function computeExerciseFacetCounts(
  items: readonly ExerciseFilterItem[],
  filters: ExerciseFilters,
): ExerciseFacetCounts {
  const bySubject = countFacet(items, { ...filters, subjects: [] }, (item) => [item.subject]);
  const byLevel = countFacet(
    items,
    { ...filters, levels: [] },
    (item) => (item.level ? [item.level] : []),
  );

  return {
    bySubject: SUBJECTS.map((subject) => ({
      subject,
      count: bySubject.counts.get(subject) ?? 0,
    })),
    byLevel: LEVELS.map((level) => ({
      level,
      count: byLevel.counts.get(level) ?? 0,
    })),
    totals: {
      subjects: bySubject.total,
      levels: byLevel.total,
    },
  };
}
