import { MATHS_PSI_CHAPTERS } from "./maths-psi";
import type { MathsCourseChapter } from "./maths-commun-types";

/**
 * Programme de mathématiques PC.
 *
 * Le programme de mathématiques PC partage les grands domaines du programme PSI :
 * algèbre linéaire et réduction, espaces euclidiens, espaces vectoriels normés,
 * suites et séries de fonctions, intégration, probabilités discrètes et calcul
 * différentiel. On réutilise donc les chapitres riches du cours PSI, avec les
 * pages dédiées `/cours/maths-pc`.
 */
export const MATHS_PC_CHAPTERS: MathsCourseChapter[] = MATHS_PSI_CHAPTERS;

export const MATHS_PC_SEMESTER_1 = MATHS_PC_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const MATHS_PC_SEMESTER_2 = MATHS_PC_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const MATHS_PC_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Chapitres 1 à 8",
    chapters: MATHS_PC_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Chapitres 9 à 19",
    chapters: MATHS_PC_SEMESTER_2,
  },
];

export const MATHS_PC_COURSE = {
  title: "Mathématiques — programme PC",
  shortTitle: "Maths PC",
  description:
    "Le cours complet de mathématiques du programme PC : dix-neuf chapitres détaillés, de l’algèbre linéaire et des espaces euclidiens aux séries, à l’intégration, aux probabilités et au calcul différentiel, avec définitions, preuves, méthodes et figures.",
  path: "/cours/maths-pc",
  levelLabel: "PC",
  chapterCount: MATHS_PC_CHAPTERS.length,
  duration: "5 h 30",
  formula: "\\dim(F\\oplus G)=\\dim F+\\dim G",
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel de mathématiques PC",
      url: "https://prepas.org/ups.php?document=91",
    },
  ],
};

export function getMathsPcChapter(id: string) {
  return MATHS_PC_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getMathsPcChapterNeighbours(id: string) {
  const index = MATHS_PC_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? MATHS_PC_CHAPTERS[index - 1] : null,
    next: index < MATHS_PC_CHAPTERS.length - 1 ? MATHS_PC_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function mathsPcChapterPath(chapter: { id: string }) {
  return `${MATHS_PC_COURSE.path}/${chapter.id}`;
}
