import {
  COURSE_LEVELS,
  type CourseLevel,
} from "./course-filter-state";
import { EXERCISE_CHAPTER_IDS } from "./exercise-chapters";
import { SUBJECTS, type Subject } from "./taxonomy";

/**
 * État des filtres de la bibliothèque d’exercices.
 *
 * Quatre facettes : la source (Medil, Henri-IV…), la matière, la filière et
 * le chapitre du cours. Comme pour les cours et les concours, les valeurs
 * d’une même facette sont combinées avec un OU, les facettes entre elles avec
 * un ET.
 *
 * Le filtrage se fait « par cours » : une fiche n’apparaît que si le chapitre
 * Medil auquel elle est rattachée correspond à la matière et à la filière
 * choisies, puis au chapitre sélectionné au deuxième étage.
 */

export const EXERCISE_SOURCE_IDS = ["medil", "henri-iv"] as const;
export type ExerciseSourceId = (typeof EXERCISE_SOURCE_IDS)[number];

export type ExerciseSource = {
  id: ExerciseSourceId;
  name: string;
  mark: string;
  tone: "lime" | "sky" | "peach";
  icon: string | null;
};

export const EXERCISE_SOURCES: readonly ExerciseSource[] = [
  {
    id: "medil",
    name: "Medil",
    mark: "M",
    tone: "peach",
    icon: "/brand/medil-bimi.svg",
  },
  {
    id: "henri-iv",
    name: "Henri-IV",
    mark: "H",
    tone: "lime",
    icon: "/resources/icons/christophebertault.fr.png",
  },
];

export function getExerciseSource(id: ExerciseSourceId) {
  return EXERCISE_SOURCES.find((source) => source.id === id) ?? null;
}

/** Matières disponibles pour les exercices. */
export const EXERCISE_SUBJECTS = SUBJECTS;
export type ExerciseSubject = Subject;

/**
 * Filières proposées dans le filtre, sans les classes étoile : le programme
 * d’une MP* est celui de MP, donc le filtre reste au niveau de la filière.
 */
export const EXERCISE_LEVELS = COURSE_LEVELS;
export type ExerciseLevel = CourseLevel;

export type ExerciseFilterItem = {
  source: ExerciseSourceId;
  subjects: readonly ExerciseSubject[];
  levels: readonly ExerciseLevel[];
  /** Chapitres Medil traités par l’exercice (deuxième étage du filtre). */
  chapters: readonly string[];
};

export type ExerciseFilters = {
  sources: ExerciseSourceId[];
  subjects: ExerciseSubject[];
  levels: ExerciseLevel[];
  chapters: string[];
};

export const EMPTY_EXERCISE_FILTERS: ExerciseFilters = {
  sources: [],
  subjects: [],
  levels: [],
  chapters: [],
};

export function matchesExerciseFilterItem(
  item: ExerciseFilterItem,
  filters: ExerciseFilters,
) {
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
  if (
    filters.chapters.length > 0 &&
    !filters.chapters.some((chapter) => item.chapters.includes(chapter))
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

function foldExerciseLevel(value: string) {
  return value.replace(/\*+$/, "");
}

/** Lit les filtres depuis l’URL. */
export function parseExerciseFilters(
  params: Record<string, string | string[] | undefined> = {},
): ExerciseFilters {
  const sources = paramValues(params.source);
  const subjects = paramValues(params.subject);
  const levels = paramValues(params.level);
  const chapters = paramValues(params.chapter);

  return {
    sources: EXERCISE_SOURCE_IDS.filter((source) => sources.includes(source)),
    subjects: EXERCISE_SUBJECTS.filter((subject) => subjects.includes(subject)),
    levels: EXERCISE_LEVELS.filter((level) =>
      levels.some((value) => foldExerciseLevel(value) === level),
    ),
    chapters: EXERCISE_CHAPTER_IDS.filter((chapter) => chapters.includes(chapter)),
  };
}

/** Sérialise les filtres dans l’ordre source → matière → filière → chapitre. */
export function exerciseFilterHref(filters: ExerciseFilters) {
  const params = new URLSearchParams();

  const sources = EXERCISE_SOURCE_IDS.filter((source) => filters.sources.includes(source));
  if (sources.length > 0) params.set("source", sources.join(","));

  const subjects = EXERCISE_SUBJECTS.filter((subject) => filters.subjects.includes(subject));
  if (subjects.length > 0) params.set("subject", subjects.join(","));

  const levels = EXERCISE_LEVELS.filter((level) => filters.levels.includes(level));
  if (levels.length > 0) params.set("level", levels.join(","));

  const chapters = EXERCISE_CHAPTER_IDS.filter((chapter) =>
    filters.chapters.includes(chapter),
  );
  if (chapters.length > 0) params.set("chapter", chapters.join(","));

  const query = params.toString();
  return query ? `/exercices?${query}` : "/exercices";
}

export function countActiveExerciseFilters(filters: ExerciseFilters) {
  return (
    new Set(filters.sources).size +
    new Set(filters.subjects).size +
    new Set(filters.levels).size +
    new Set(filters.chapters).size
  );
}

export type ExerciseFacetCounts = {
  bySource: { source: ExerciseSourceId; count: number }[];
  bySubject: { subject: ExerciseSubject; count: number }[];
  byLevel: { level: ExerciseLevel; count: number }[];
  byChapter: { chapter: string; count: number }[];
  totals: { sources: number; subjects: number; levels: number; chapters: number };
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

/** Compte les fiches par facette en retirant la facette comptée. */
export function computeExerciseFacetCounts(
  items: readonly ExerciseFilterItem[],
  filters: ExerciseFilters,
): ExerciseFacetCounts {
  const bySource = countFacet(items, { ...filters, sources: [] }, (item) => [item.source]);
  const bySubject = countFacet(items, { ...filters, subjects: [] }, (item) => item.subjects);
  const byLevel = countFacet(items, { ...filters, levels: [] }, (item) => item.levels);
  const byChapter = countFacet(items, { ...filters, chapters: [] }, (item) => item.chapters);

  return {
    bySource: EXERCISE_SOURCE_IDS.map((source) => ({
      source,
      count: bySource.counts.get(source) ?? 0,
    })),
    bySubject: EXERCISE_SUBJECTS.map((subject) => ({
      subject,
      count: bySubject.counts.get(subject) ?? 0,
    })),
    byLevel: EXERCISE_LEVELS.map((level) => ({
      level,
      count: byLevel.counts.get(level) ?? 0,
    })),
    byChapter: EXERCISE_CHAPTER_IDS.map((chapter) => ({
      chapter,
      count: byChapter.counts.get(chapter) ?? 0,
    })),
    totals: {
      sources: bySource.total,
      subjects: bySubject.total,
      levels: byLevel.total,
      chapters: byChapter.total,
    },
  };
}
