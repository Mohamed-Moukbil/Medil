import { MATHS_SEMESTER_1 } from "./maths-commun-semestre-1";
import { MATHS_SEMESTER_2 } from "./maths-commun-semestre-2";
import type { MathsCourseChapter } from "./maths-commun-types";

export {
  MATHS_SEMESTER_1,
  MATHS_SEMESTER_2,
};
export type { MathsCourseChapter, MathsCourseSection, MathsFigureId } from "./maths-commun-types";

export const MATHS_COMMUN_CHAPTERS: MathsCourseChapter[] = [
  ...MATHS_SEMESTER_1,
  ...MATHS_SEMESTER_2,
];

export const MATHS_COMMUN_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Chapitres 1 à 10",
    chapters: MATHS_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Chapitres 11 à 20",
    chapters: MATHS_SEMESTER_2,
  },
];

export const MATHS_COMMUN_COURSE = {
  title: "Mathématiques — programme commun MPSI / MP2I",
  shortTitle: "Maths MPSI / MP2I",
  description:
    "Le cours complet de mathématiques du programme commun MPSI / MP2I : vingt chapitres détaillés, des définitions aux preuves, avec figures, méthodes et points de vigilance.",
  path: "/cours/maths-mpsi-mp2i",
  levelLabel: "MPSI · MP2I",
  chapterCount: MATHS_COMMUN_CHAPTERS.length,
  duration: "4 h 30",
  formula: "\\forall \\varepsilon>0,\\ \\exists N\\in\\mathbb{N},\\ \\forall n\\ge N,\\ |u_n-\\ell|<\\varepsilon",
  sources: [
    {
      name: "Exo7",
      label: "Cours de mathématiques",
      url: "https://exo7.emath.fr/",
    },
    {
      name: "Bibmath",
      label: "Ressources de mathématiques",
      url: "https://www.bibmath.net/",
    },
  ],
};

export function getMathsChapter(id: string) {
  return MATHS_COMMUN_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getMathsChapterNeighbours(id: string) {
  const index = MATHS_COMMUN_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? MATHS_COMMUN_CHAPTERS[index - 1] : null,
    next: index < MATHS_COMMUN_CHAPTERS.length - 1 ? MATHS_COMMUN_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function mathsChapterPath(chapter: { id: string }) {
  return `${MATHS_COMMUN_COURSE.path}/${chapter.id}`;
}
