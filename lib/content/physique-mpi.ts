import { PHYSIQUE_MP_CHAPTERS } from "./physique-mp";
import type { PhysicsCourseChapter } from "./physique-chimie-types";

export type { PhysicsCourseChapter, PhysicsCourseSection } from "./physique-chimie-types";

/**
 * Programme de physique MPI.
 *
 * La physique MPI partage le programme de physique MP : on réutilise les
 * dix-huit chapitres riches du cours MP, avec les pages dédiées `/cours/physique-mpi`.
 */
export const PHYSIQUE_MPI_CHAPTERS: PhysicsCourseChapter[] = PHYSIQUE_MP_CHAPTERS;

export const PHYSIQUE_MPI_SEMESTER_1 = PHYSIQUE_MPI_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const PHYSIQUE_MPI_SEMESTER_2 = PHYSIQUE_MPI_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const PHYSIQUE_MPI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: `Chapitres 1 à ${PHYSIQUE_MPI_SEMESTER_1.length}`,
    chapters: PHYSIQUE_MPI_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: `Chapitres ${PHYSIQUE_MPI_SEMESTER_1.length + 1} à ${PHYSIQUE_MPI_CHAPTERS.length}`,
    chapters: PHYSIQUE_MPI_SEMESTER_2,
  },
];

export const PHYSIQUE_MPI_COURSE = {
  title: "Physique — programme MPI",
  shortTitle: "Physique MPI",
  description:
    "Le cours de physique MPI en dix-huit chapitres : référentiels non galiléens, dynamique du solide, électromagnétisme et ondes, optique ondulatoire, thermodynamique et physique quantique, avec définitions, démonstrations, méthodes et figures.",
  path: "/cours/physique-mpi",
  levelLabel: "MPI",
  chapterCount: PHYSIQUE_MPI_CHAPTERS.length,
  themeCount: 4,
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel de physique-chimie MPI",
      url: "https://prepas.org/ups.php?document=89",
    },
  ],
};

export function getPhysiqueMPIChapter(id: string) {
  return PHYSIQUE_MPI_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getPhysiqueMPIChapterNeighbours(id: string) {
  const index = PHYSIQUE_MPI_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? PHYSIQUE_MPI_CHAPTERS[index - 1] : null,
    next: index < PHYSIQUE_MPI_CHAPTERS.length - 1 ? PHYSIQUE_MPI_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function physiqueMPIChapterPath(chapter: { id: string }) {
  return `${PHYSIQUE_MPI_COURSE.path}/${chapter.id}`;
}
