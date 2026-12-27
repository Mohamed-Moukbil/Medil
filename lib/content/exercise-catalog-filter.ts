import { COURSE_LEVELS, type CourseLevel } from "./course-filter-state";
import {
  PRACTICE_DIFFICULTIES,
  PRACTICE_SOURCE_IDS,
  type PracticeDifficulty,
  type PracticeSourceId,
} from "./practice-types";
import { SUBJECTS, type Subject } from "./taxonomy";

/**
 * Filtres de la banque d’exercices alignée sur les cours.
 *
 * Facettes : source, matière, filière, difficulté, chapitre et recherche.
 * Les valeurs d’une même facette se combinent en OU, les facettes en ET.
 * L’URL reste la source de vérité pour le rendu serveur et les liens partagés.
 */
export type ExerciseCatalogFilters = {
  sources: PracticeSourceId[];
  subjects: Subject[];
  levels: CourseLevel[];
  difficulties: PracticeDifficulty[];
  chapters: string[];
  q: string;
};

export type ExerciseCatalogFilterItem = {
  id: string;
  title: string;
  source: PracticeSourceId;
  subjects: readonly Subject[];
  levels: readonly CourseLevel[];
  difficulties: readonly PracticeDifficulty[];
  chapters: readonly string[];
  search: string;
};

export const EMPTY_EXERCISE_CATALOG_FILTERS: ExerciseCatalogFilters = {
  sources: [],
  subjects: [],
  levels: [],
  difficulties: [],
  chapters: [],
  q: "",
};

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function toExerciseCatalogFilterItem(input: {
  id: string;
  title: string;
  source: PracticeSourceId;
  subjects: readonly Subject[];
  levels: readonly CourseLevel[];
  difficulty: PracticeDifficulty;
  chapters: readonly string[];
  search?: string;
}): ExerciseCatalogFilterItem {
  return {
    id: input.id,
    title: input.title,
    source: input.source,
    subjects: input.subjects,
    levels: input.levels,
    difficulties: [input.difficulty],
    chapters: input.chapters,
    search: normalizeText(
      [input.title, input.search ?? "", input.source, ...input.subjects, ...input.levels, ...input.chapters].join(" "),
    ),
  };
}

function paramValues(value: string | string[] | undefined) {
  if (!value) return [];
  return (Array.isArray(value) ? value : [value])
    .flatMap((entry) => entry.split(","))
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function parseDifficulty(value: string): PracticeDifficulty | null {
  const numeric = Number.parseInt(value.replace(/\/5.*$/, ""), 10);
  if (PRACTICE_DIFFICULTIES.includes(numeric as PracticeDifficulty)) {
    return numeric as PracticeDifficulty;
  }
  return null;
}

export function parseExerciseCatalogFilters(
  params: Record<string, string | string[] | undefined> = {},
): ExerciseCatalogFilters {
  const sources = paramValues(params.source);
  const subjects = paramValues(params.subject);
  const levels = paramValues(params.level);
  const difficulties = paramValues(params.difficulty);
  const chapters = paramValues(params.chapter);
  const qValue = Array.isArray(params.q) ? params.q[0] : params.q;

  return {
    sources: PRACTICE_SOURCE_IDS.filter((source) => sources.includes(source)),
    subjects: SUBJECTS.filter((subject) => subjects.includes(subject)),
    levels: COURSE_LEVELS.filter((level) =>
      levels.some((value) => value.replace(/\*+$/, "") === level),
    ),
    difficulties: PRACTICE_DIFFICULTIES.filter((difficulty) =>
      difficulties.some((value) => parseDifficulty(value) === difficulty),
    ),
    chapters: [...new Set(chapters)].sort(),
    q: qValue?.trim() ?? "",
  };
}

export function exerciseCatalogFilterHref(filters: ExerciseCatalogFilters) {
  const params = new URLSearchParams();
  const sources = PRACTICE_SOURCE_IDS.filter((source) => filters.sources.includes(source));
  if (sources.length > 0) params.set("source", sources.join(","));

  const subjects = SUBJECTS.filter((subject) => filters.subjects.includes(subject));
  if (subjects.length > 0) params.set("subject", subjects.join(","));

  const levels = COURSE_LEVELS.filter((level) => filters.levels.includes(level));
  if (levels.length > 0) params.set("level", levels.join(","));

  const difficulties = PRACTICE_DIFFICULTIES.filter((difficulty) =>
    filters.difficulties.includes(difficulty),
  );
  if (difficulties.length > 0) params.set("difficulty", difficulties.join(","));

  if (filters.chapters.length > 0) params.set("chapter", [...filters.chapters].sort().join(","));
  if (filters.q) params.set("q", filters.q);

  const query = params.toString();
  return query ? `/exercices?${query}` : "/exercices";
}

export function countActiveExerciseCatalogFilters(filters: ExerciseCatalogFilters) {
  return (
    new Set(filters.sources).size +
    new Set(filters.subjects).size +
    new Set(filters.levels).size +
    new Set(filters.difficulties).size +
    new Set(filters.chapters).size +
    (filters.q ? 1 : 0)
  );
}

export function matchesExerciseCatalogItem(
  item: ExerciseCatalogFilterItem,
  filters: ExerciseCatalogFilters,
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
    filters.difficulties.length > 0 &&
    !filters.difficulties.some((difficulty) => item.difficulties.includes(difficulty))
  ) {
    return false;
  }
  if (
    filters.chapters.length > 0 &&
    !filters.chapters.some((chapter) => item.chapters.includes(chapter))
  ) {
    return false;
  }
  if (filters.q) {
    const query = normalizeText(filters.q);
    if (query && !item.search.includes(query)) return false;
  }
  return true;
}

export type ExerciseCatalogFacetCounts = {
  bySource: Record<PracticeSourceId, number>;
  bySubject: Record<Subject, number>;
  byLevel: Record<CourseLevel, number>;
  byDifficulty: Record<PracticeDifficulty, number>;
  byChapter: Record<string, number>;
  totals: {
    sources: number;
    subjects: number;
    levels: number;
    difficulties: number;
    chapters: number;
  };
};

function emptyCounts<K extends string | number>(keys: readonly K[]) {
  return Object.fromEntries(keys.map((key) => [key, 0])) as Record<K, number>;
}

function countFacet(
  items: readonly ExerciseCatalogFilterItem[],
  baseFilters: ExerciseCatalogFilters,
) {
  let total = 0;
  const bySource = emptyCounts(PRACTICE_SOURCE_IDS);
  const bySubject = emptyCounts(SUBJECTS);
  const byLevel = emptyCounts(COURSE_LEVELS);
  const byDifficulty = emptyCounts(PRACTICE_DIFFICULTIES);
  const byChapter: Record<string, number> = {};

  for (const item of items) {
    if (!matchesExerciseCatalogItem(item, baseFilters)) continue;
    total += 1;
    bySource[item.source] += 1;
    for (const subject of new Set(item.subjects)) bySubject[subject] += 1;
    for (const level of new Set(item.levels)) byLevel[level] += 1;
    for (const difficulty of new Set(item.difficulties)) byDifficulty[difficulty] += 1;
    for (const chapter of new Set(item.chapters)) {
      byChapter[chapter] = (byChapter[chapter] ?? 0) + 1;
    }
  }

  return { total, bySource, bySubject, byLevel, byDifficulty, byChapter };
}

export function computeExerciseCatalogFacetCounts(
  items: readonly ExerciseCatalogFilterItem[],
  filters: ExerciseCatalogFilters,
): ExerciseCatalogFacetCounts {
  const base = { ...filters, q: "" };
  const source = countFacet(items, { ...base, sources: [] });
  const subject = countFacet(items, { ...base, subjects: [] });
  const level = countFacet(items, { ...base, levels: [] });
  const difficulty = countFacet(items, { ...base, difficulties: [] });
  const chapter = countFacet(items, { ...base, chapters: [] });

  return {
    bySource: source.bySource,
    bySubject: subject.bySubject,
    byLevel: level.byLevel,
    byDifficulty: difficulty.byDifficulty,
    byChapter: chapter.byChapter,
    totals: {
      sources: source.total,
      subjects: subject.total,
      levels: level.total,
      difficulties: difficulty.total,
      chapters: chapter.total,
    },
  };
}
