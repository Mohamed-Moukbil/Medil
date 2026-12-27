import { INFORMATIQUE_MP2I_CHAPTERS } from "./informatique-mp2i";
import { INFORMATIQUE_MP_CHAPTERS } from "./informatique-mp";
import type { ComputerScienceCourseChapter } from "./informatique-types";

export type { ComputerScienceCourseChapter, ComputerScienceCourseSection } from "./informatique-types";

const MP2I_CHAPTERS = INFORMATIQUE_MP2I_CHAPTERS.map((chapter, index) => ({
  ...chapter,
  number: String(index + 1),
  sections: [],
}));

const EXTRA_TITLES = [
  "tables-hachage",
  "files-priorite-tas",
  "complexite-classes",
] as const;

const EXTRA_THEME = 8;
const EXTRA_THEME_TITLE = "Algorithmique avancée et complexité";

const EXTRA_CHAPTERS: ComputerScienceCourseChapter[] = EXTRA_TITLES.map((id, index) => {
  const source = INFORMATIQUE_MP_CHAPTERS.find((chapter) => chapter.id === id);
  if (!source) throw new Error(`Chapitre d'informatique introuvable : ${id}`);
  return {
    ...source,
    number: String(MP2I_CHAPTERS.length + index + 1),
    semester: 2,
    theme: EXTRA_THEME,
    themeTitle: EXTRA_THEME_TITLE,
    sections: [],
  };
});

export const INFORMATIQUE_MPI_CHAPTERS: ComputerScienceCourseChapter[] = [
  ...MP2I_CHAPTERS,
  ...EXTRA_CHAPTERS,
];

export const INFORMATIQUE_MPI_SEMESTER_1 = INFORMATIQUE_MPI_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const INFORMATIQUE_MPI_SEMESTER_2 = INFORMATIQUE_MPI_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const INFORMATIQUE_MPI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: `Chapitres 1 à ${INFORMATIQUE_MPI_SEMESTER_1.length}`,
    chapters: INFORMATIQUE_MPI_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: `Chapitres ${INFORMATIQUE_MPI_SEMESTER_1.length + 1} à ${INFORMATIQUE_MPI_CHAPTERS.length}`,
    chapters: INFORMATIQUE_MPI_SEMESTER_2,
  },
];

export const INFORMATIQUE_MPI_COURSE = {
  title: "Informatique — programme MPI",
  shortTitle: "Informatique MPI",
  description:
    "Le cours d’informatique MPI en vingt chapitres : programmation, structures de données, algorithmique, graphes, logique, bases de données, hachage, files de priorité et complexité, avec définitions, démonstrations, code et figures.",
  path: "/cours/informatique-mpi",
  levelLabel: "MPI",
  chapterCount: INFORMATIQUE_MPI_CHAPTERS.length,
  themeCount: 8,
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel d’informatique MPI",
      url: "https://prepas.org/ups.php?document=88",
    },
  ],
};

export function getInformatiqueMPIChapter(id: string) {
  return INFORMATIQUE_MPI_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getInformatiqueMPIChapterNeighbours(id: string) {
  const index = INFORMATIQUE_MPI_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? INFORMATIQUE_MPI_CHAPTERS[index - 1] : null,
    next: index < INFORMATIQUE_MPI_CHAPTERS.length - 1 ? INFORMATIQUE_MPI_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function informatiqueMPIChapterPath(chapter: { id: string }) {
  return `${INFORMATIQUE_MPI_COURSE.path}/${chapter.id}`;
}
