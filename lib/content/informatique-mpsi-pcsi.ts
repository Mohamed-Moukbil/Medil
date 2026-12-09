import { INFORMATIQUE_SEMESTER_1 } from "./informatique-semestre-1";
import { INFORMATIQUE_SEMESTER_2 } from "./informatique-semestre-2";
import type { ComputerScienceCourseChapter } from "./informatique-types";

export { INFORMATIQUE_SEMESTER_1, INFORMATIQUE_SEMESTER_2 };
export type { ComputerScienceCourseChapter, ComputerScienceCourseSection } from "./informatique-types";

export const INFORMATIQUE_MPSI_PCSI_CHAPTERS: ComputerScienceCourseChapter[] = [
  ...INFORMATIQUE_SEMESTER_1,
  ...INFORMATIQUE_SEMESTER_2,
];

export const INFORMATIQUE_MPSI_PCSI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Thème 1 · Sections 1.1 à 1.9",
    chapters: INFORMATIQUE_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Thèmes 2 et 3 · Sections 2.1 à 3.3",
    chapters: INFORMATIQUE_SEMESTER_2,
  },
];

export const INFORMATIQUE_MPSI_PCSI_COURSE = {
  title: "Informatique — tronc commun MPSI / PCSI",
  shortTitle: "Informatique MPSI / PCSI",
  description:
    "Le cours d’informatique du tronc commun MPSI / PCSI : quinze chapitres, de l’algorithmique et la programmation aux graphes, aux bases de données et à l’étude des jeux.",
  path: "/cours/informatique-mpsi-pcsi",
  levelLabel: "MPSI · PCSI",
  chapterCount: INFORMATIQUE_MPSI_PCSI_CHAPTERS.length,
  themeCount: 3,
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel 2021",
      url: "https://prepas.org/ups.php?document=72",
    },
    {
      name: "France IOI",
      label: "Parcours d’algorithmique",
      url: "https://www.france-ioi.org/",
    },
  ],
};

export function getInformatiqueChapter(id: string) {
  return INFORMATIQUE_MPSI_PCSI_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getInformatiqueChapterNeighbours(id: string) {
  const index = INFORMATIQUE_MPSI_PCSI_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? INFORMATIQUE_MPSI_PCSI_CHAPTERS[index - 1] : null,
    next:
      index < INFORMATIQUE_MPSI_PCSI_CHAPTERS.length - 1
        ? INFORMATIQUE_MPSI_PCSI_CHAPTERS[index + 1]
        : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function informatiqueChapterPath(chapter: { id: string }) {
  return `${INFORMATIQUE_MPSI_PCSI_COURSE.path}/${chapter.id}`;
}
