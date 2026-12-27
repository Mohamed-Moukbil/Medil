import { HENRI_IV_EXERCISE_SHEETS } from "./henri-iv-exercises";
import {
  matchesExerciseCatalogItem,
  toExerciseCatalogFilterItem,
  type ExerciseCatalogFilterItem,
  type ExerciseCatalogFilters,
} from "./exercise-catalog-filter";
import type { CourseLevel } from "./course-filter-state";
import type { Subject } from "./taxonomy";
import { MEDIL_EXERCISES } from "./practice-exercises-medil";
import { MEDIL_PHYSIQUE_INFO_EXERCISES } from "./practice-exercises-medil-physique-info";
import { SOURCE_EXERCISES } from "./practice-exercises-sources";
import { getChapterTitle } from "./practice-chapters";
import type { PracticeExercise } from "./practice-types";

const HENRI_IV_SHEETS: readonly PracticeExercise[] = HENRI_IV_EXERCISE_SHEETS.map((sheet) => ({
  id: `henri-iv-${sheet.id}`,
  title: sheet.title,
  subject: "Maths",
  levels: ["MPSI", "MP2I"],
  chapters: sheet.chapterIds,
  source: "henri-iv",
  origin: "Christophe Bertault · Lycée Henri-IV",
  difficulty: 3,
  minutes: 45,
  equation: undefined,
  teaser: `Fiche d’exercices n° ${sheet.number} d’Henri-IV, avec énoncés et indications officiels en PDF.`,
  statement: `Fiche d’exercices de mathématiques de Christophe Bertault (Henri-IV), rattachée aux chapitres du cours Medil correspondants. Les énoncés et les indications sont disponibles dans les PDF officiels.`,
  solution: [],
  kind: "sheet",
  url: "https://christophebertault.fr/cours-et-exercices/",
  pdfUrl: sheet.exerciseUrl,
  indicationsUrl: sheet.indicationsUrl,
  reference: true,
  verified: true,
}));

export const PRACTICE_EXERCISES: readonly PracticeExercise[] = [
  ...MEDIL_EXERCISES,
  ...MEDIL_PHYSIQUE_INFO_EXERCISES,
  ...SOURCE_EXERCISES,
  ...HENRI_IV_SHEETS,
];

const EXERCISES_BY_ID = new Map(PRACTICE_EXERCISES.map((exercise) => [exercise.id, exercise]));

export const PRACTICE_EXERCISE_COUNT = PRACTICE_EXERCISES.length;

export function getPracticeExercise(id: string): PracticeExercise | null {
  return EXERCISES_BY_ID.get(id) ?? null;
}

export function toPracticeExerciseFilterItem(
  exercise: PracticeExercise,
): ExerciseCatalogFilterItem {
  return toExerciseCatalogFilterItem({
    id: exercise.id,
    title: exercise.title,
    source: exercise.source,
    subjects: [exercise.subject],
    levels: exercise.levels,
    difficulty: exercise.difficulty,
    chapters: exercise.chapters,
    search: [exercise.teaser, exercise.origin ?? "", ...(exercise.tags ?? [])].join(" "),
  });
}

export function getPracticeExerciseFilterItems(): ExerciseCatalogFilterItem[] {
  return PRACTICE_EXERCISES.map(toPracticeExerciseFilterItem);
}

export function getFilteredPracticeExercises(
  filters: ExerciseCatalogFilters,
): PracticeExercise[] {
  return PRACTICE_EXERCISES.filter((exercise) =>
    matchesExerciseCatalogItem(toPracticeExerciseFilterItem(exercise), filters),
  );
}

export type PracticeChapterOption = { id: string; label: string };

const CHAPTER_LABELS = new Map<string, string>();

for (const exercise of PRACTICE_EXERCISES) {
  for (const chapterId of exercise.chapters) {
    if (CHAPTER_LABELS.has(chapterId)) continue;
    let label: string | null = null;
    for (const level of exercise.levels) {
      label = getChapterTitle(exercise.subject, level, chapterId);
      if (label) break;
    }
    if (!label) {
      label = chapterId
        .replace(/-/g, " ")
        .replace(/^./, (letter) => letter.toUpperCase());
    }
    CHAPTER_LABELS.set(chapterId, label);
  }
}

export function getPracticeExerciseChapterOptions(): PracticeChapterOption[] {
  return [...CHAPTER_LABELS.entries()]
    .map(([id, label]) => ({ id, label }))
    .sort((a, b) => a.label.localeCompare(b.label, "fr"));
}

/** Exercices de référence rattachés à un chapitre de cours. */
export function getReferenceExercisesForChapter(
  chapterId: string,
  options: { subject?: Subject; level?: CourseLevel; limit?: number } = {},
): PracticeExercise[] {
  const { subject, level, limit = 4 } = options;
  const matches = PRACTICE_EXERCISES.filter((exercise) => {
    if (!exercise.chapters.includes(chapterId)) return false;
    if (subject && exercise.subject !== subject) return false;
    if (level && !exercise.levels.includes(level)) return false;
    return true;
  });

  return [...matches]
    .sort((a, b) => {
      const referenceDelta = Number(Boolean(b.reference)) - Number(Boolean(a.reference));
      if (referenceDelta !== 0) return referenceDelta;
      const kindDelta = Number(a.kind === "sheet") - Number(b.kind === "sheet");
      if (kindDelta !== 0) return kindDelta;
      return a.difficulty - b.difficulty;
    })
    .slice(0, limit);
}

/** Exercices alignés sur un cours (matière + filière), sans chapitre précis. */
export function getPracticeExercisesForCourse(
  subject: Subject,
  level: CourseLevel,
  limit = 4,
): PracticeExercise[] {
  return PRACTICE_EXERCISES.filter(
    (exercise) => exercise.subject === subject && exercise.levels.includes(level),
  )
    .sort((a, b) => {
      const referenceDelta = Number(Boolean(b.reference)) - Number(Boolean(a.reference));
      if (referenceDelta !== 0) return referenceDelta;
      return a.difficulty - b.difficulty;
    })
    .slice(0, limit);
}

/** Exercices liés aux mêmes chapitres, pour la fiche détail. */
export function getRelatedPracticeExercises(exercise: PracticeExercise, limit = 4) {
  return PRACTICE_EXERCISES.filter(
    (candidate) =>
      candidate.id !== exercise.id &&
      candidate.subject === exercise.subject &&
      candidate.chapters.some((chapter) => exercise.chapters.includes(chapter)),
  )
    .sort((a, b) => {
      const sharedA = a.chapters.filter((chapter) => exercise.chapters.includes(chapter)).length;
      const sharedB = b.chapters.filter((chapter) => exercise.chapters.includes(chapter)).length;
      return sharedB - sharedA || a.difficulty - b.difficulty;
    })
    .slice(0, limit);
}
