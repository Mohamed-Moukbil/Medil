import { INFORMATIQUE_PSI_CHAPTERS } from "./informatique-psi";
import type { ComputerScienceCourseChapter } from "./informatique-types";

export type { ComputerScienceCourseChapter, ComputerScienceCourseSection } from "./informatique-types";

/**
 * Programme d'informatique PC.
 *
 * Le cours reprend les dix-huit chapitres riches d'informatique PSI :
 * programmation, structures de données, arbres, graphes, programmation
 * dynamique, hachage, files de priorité, textes, bases de données, tests,
 * mémoire et cryptographie.
 */
export const INFORMATIQUE_PC_CHAPTERS: ComputerScienceCourseChapter[] =
  INFORMATIQUE_PSI_CHAPTERS;

export const INFORMATIQUE_PC_SEMESTER_1 = INFORMATIQUE_PC_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const INFORMATIQUE_PC_SEMESTER_2 = INFORMATIQUE_PC_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const INFORMATIQUE_PC_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: `Chapitres 1 à ${INFORMATIQUE_PC_SEMESTER_1.length}`,
    chapters: INFORMATIQUE_PC_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: `Chapitres ${INFORMATIQUE_PC_SEMESTER_1.length + 1} à ${INFORMATIQUE_PC_CHAPTERS.length}`,
    chapters: INFORMATIQUE_PC_SEMESTER_2,
  },
];

export const INFORMATIQUE_PC_COURSE = {
  title: "Informatique — programme PC",
  shortTitle: "Informatique PC",
  description:
    "Le cours d’informatique PC en dix-huit chapitres : complexité, programmation, structures de données, arbres, graphes, programmation dynamique, hachage, files de priorité, textes, bases de données, tests, mémoire et cryptographie.",
  path: "/cours/informatique-pc",
  levelLabel: "PC",
  chapterCount: INFORMATIQUE_PC_CHAPTERS.length,
  themeCount: 4,
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel d’informatique PC",
      url: "https://prepas.org/ups.php?document=72",
    },
  ],
};

export function getInformatiquePCChapter(id: string) {
  return INFORMATIQUE_PC_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getInformatiquePCChapterNeighbours(id: string) {
  const index = INFORMATIQUE_PC_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? INFORMATIQUE_PC_CHAPTERS[index - 1] : null,
    next: index < INFORMATIQUE_PC_CHAPTERS.length - 1 ? INFORMATIQUE_PC_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function informatiquePCChapterPath(chapter: { id: string }) {
  return `${INFORMATIQUE_PC_COURSE.path}/${chapter.id}`;
}
