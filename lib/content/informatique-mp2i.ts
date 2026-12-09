import { INFORMATIQUE_MP2I_SEMESTER_1 } from "./informatique-mp2i-semestre-1";
import { INFORMATIQUE_MP2I_SEMESTER_2 } from "./informatique-mp2i-semestre-2";
import type { ComputerScienceCourseChapter } from "./informatique-types";

export { INFORMATIQUE_MP2I_SEMESTER_1, INFORMATIQUE_MP2I_SEMESTER_2 };

export const INFORMATIQUE_MP2I_CHAPTERS: ComputerScienceCourseChapter[] = [
  ...INFORMATIQUE_MP2I_SEMESTER_1,
  ...INFORMATIQUE_MP2I_SEMESTER_2,
];

export const INFORMATIQUE_MP2I_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Huit chapitres · Sections 1.1 à 5.2",
    chapters: INFORMATIQUE_MP2I_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Neuf chapitres · Sections 3.3 à 7",
    chapters: INFORMATIQUE_MP2I_SEMESTER_2,
  },
];

export const INFORMATIQUE_MP2I_COURSE = {
  title: "Informatique — programme MP2I",
  shortTitle: "Informatique MP2I",
  description:
    "Le cours d’informatique de MP2I, partie MP2I du programme MPI : dix-sept chapitres, des méthodes de programmation aux structures de données, à l’algorithmique, à la logique et aux bases de données.",
  path: "/cours/informatique-mp2i",
  levelLabel: "MP2I",
  chapterCount: INFORMATIQUE_MP2I_CHAPTERS.length,
  themeCount: 7,
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel MPI 2021",
      url: "https://prepas.org/ups.php?document=73",
    },
    {
      name: "OCaml",
      label: "Documentation du langage",
      url: "https://ocaml.org/docs",
    },
  ],
};

export function getInformatiqueMp2iChapter(id: string) {
  return INFORMATIQUE_MP2I_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getInformatiqueMp2iChapterNeighbours(id: string) {
  const index = INFORMATIQUE_MP2I_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? INFORMATIQUE_MP2I_CHAPTERS[index - 1] : null,
    next:
      index < INFORMATIQUE_MP2I_CHAPTERS.length - 1
        ? INFORMATIQUE_MP2I_CHAPTERS[index + 1]
        : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function informatiqueMp2iChapterPath(chapter: { id: string }) {
  return `${INFORMATIQUE_MP2I_COURSE.path}/${chapter.id}`;
}
