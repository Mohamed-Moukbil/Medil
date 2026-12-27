import { PHYSIQUE_PSI_CHAPTERS } from "./physique-psi";
import type { PhysicsCourseChapter } from "./physique-chimie-types";

export type { PhysicsCourseChapter, PhysicsCourseSection } from "./physique-chimie-types";

/**
 * Programme de physique PC.
 *
 * La physique PC partage les grands domaines du programme PSI : mécanique,
 * électromagnétisme et ondes, optique ondulatoire, signaux, thermodynamique et
 * physique quantique. On réutilise les vingt-et-un chapitres riches du cours PSI,
 * avec les pages dédiées `/cours/physique-pc`.
 */
export const PHYSIQUE_PC_CHAPTERS: PhysicsCourseChapter[] = PHYSIQUE_PSI_CHAPTERS;

export const PHYSIQUE_PC_SEMESTER_1 = PHYSIQUE_PC_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const PHYSIQUE_PC_SEMESTER_2 = PHYSIQUE_PC_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const PHYSIQUE_PC_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: `Chapitres 1 à ${PHYSIQUE_PC_SEMESTER_1.length}`,
    chapters: PHYSIQUE_PC_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: `Chapitres ${PHYSIQUE_PC_SEMESTER_1.length + 1} à ${PHYSIQUE_PC_CHAPTERS.length}`,
    chapters: PHYSIQUE_PC_SEMESTER_2,
  },
];

export const PHYSIQUE_PC_COURSE = {
  title: "Physique — programme PC",
  shortTitle: "Physique PC",
  description:
    "Le cours de physique PC en vingt-et-un chapitres : référentiels non galiléens, mécanique des fluides, électromagnétisme et ondes, optique ondulatoire, signaux et filtrage, thermodynamique et physique quantique, avec définitions, démonstrations, méthodes et figures.",
  path: "/cours/physique-pc",
  levelLabel: "PC",
  chapterCount: PHYSIQUE_PC_CHAPTERS.length,
  themeCount: 4,
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel de physique PC",
      url: "https://prepas.org/ups.php?document=92",
    },
  ],
};

export function getPhysiquePCChapter(id: string) {
  return PHYSIQUE_PC_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getPhysiquePCChapterNeighbours(id: string) {
  const index = PHYSIQUE_PC_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? PHYSIQUE_PC_CHAPTERS[index - 1] : null,
    next: index < PHYSIQUE_PC_CHAPTERS.length - 1 ? PHYSIQUE_PC_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function physiquePCChapterPath(chapter: { id: string }) {
  return `${PHYSIQUE_PC_COURSE.path}/${chapter.id}`;
}
