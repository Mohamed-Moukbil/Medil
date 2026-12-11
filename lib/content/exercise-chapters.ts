import { MATHS_LIBRARY_CHAPTERS } from "./maths-commun-library";

/**
 * Chapitres proposés au deuxième étage du filtre d’exercices.
 *
 * Ils viennent du cours Medil de maths MPSI / MP2I : une fois la matière
 * choisie, l’élève peut descendre au chapitre pour ne voir que les fiches qui
 * le traitent.
 */

export type ExerciseChapterOption = {
  id: string;
  number: number;
  title: string;
  label: string;
  shortLabel: string;
  semester: 1 | 2;
};

function chapterLabel(number: number, title: string) {
  return `Ch. ${String(number).padStart(2, "0")} · ${title}`;
}

export const EXERCISE_CHAPTERS: readonly ExerciseChapterOption[] =
  MATHS_LIBRARY_CHAPTERS.map((chapter) => ({
    id: chapter.id,
    number: chapter.number,
    title: chapter.title,
    label: chapterLabel(chapter.number, chapter.title),
    shortLabel: `Ch. ${String(chapter.number).padStart(2, "0")}`,
    semester: chapter.semester,
  }));

export const EXERCISE_CHAPTER_IDS = EXERCISE_CHAPTERS.map((chapter) => chapter.id);

const EXERCISE_CHAPTERS_BY_ID = new Map(
  EXERCISE_CHAPTERS.map((chapter) => [chapter.id, chapter]),
);

export function getExerciseChapter(id: string) {
  return EXERCISE_CHAPTERS_BY_ID.get(id) ?? null;
}
