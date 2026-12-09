import { PHYSIQUE_CHIMIE_SEMESTER_1 } from "./physique-chimie-semestre-1";
import { PHYSIQUE_CHIMIE_SEMESTER_2 } from "./physique-chimie-semestre-2";
import type { PhysicsCourseChapter } from "./physique-chimie-types";

export type { PhysicsCourseChapter, PhysicsCourseSection } from "./physique-chimie-types";

export const PHYSIQUE_CHIMIE_MPSI_CHAPTERS: PhysicsCourseChapter[] = [
  ...PHYSIQUE_CHIMIE_SEMESTER_1,
  ...PHYSIQUE_CHIMIE_SEMESTER_2,
];

export const PHYSIQUE_CHIMIE_MPSI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Chapitres 1 à 16",
    chapters: PHYSIQUE_CHIMIE_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Chapitres 17 à 35",
    chapters: PHYSIQUE_CHIMIE_SEMESTER_2,
  },
];

export const PHYSIQUE_CHIMIE_MPSI_COURSE = {
  title: "Physique-chimie — MPSI",
  shortTitle: "Physique-chimie MPSI",
  description:
    "Le programme officiel de physique-chimie MPSI en trente-cinq chapitres : ondes et signaux, mouvements et interactions, énergie, constitution et transformations de la matière.",
  path: "/cours/physique-chimie-mpsi",
  levelLabel: "MPSI",
  chapterCount: PHYSIQUE_CHIMIE_MPSI_CHAPTERS.length,
  themeCount: 4,
  sources: [
    {
      name: "Programme officiel",
      label: "Physique-chimie MPSI · BO 2021",
      url: "https://prepas.org/ups.php?document=71",
    },
    {
      name: "Ministère",
      label: "Bulletin officiel de l’Éducation nationale",
      url: "https://www.education.gouv.fr/pid285/bulletin_officiel.html?pid_bo=40147",
    },
  ],
};

export function getPhysiqueChimieChapter(id: string) {
  return PHYSIQUE_CHIMIE_MPSI_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getPhysiqueChimieChapterNeighbours(id: string) {
  const index = PHYSIQUE_CHIMIE_MPSI_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? PHYSIQUE_CHIMIE_MPSI_CHAPTERS[index - 1] : null,
    next:
      index < PHYSIQUE_CHIMIE_MPSI_CHAPTERS.length - 1
        ? PHYSIQUE_CHIMIE_MPSI_CHAPTERS[index + 1]
        : null,
  };
}

/** Chapitre parent lorsque la section est rattachée à une section plus générale. */
export function getPhysiqueChimieChapterParent(id: string) {
  return (
    PHYSIQUE_CHIMIE_MPSI_CHAPTERS.find((chapter) => chapter.parts?.includes(id)) ?? null
  );
}

/** URL de la page dédiée à un chapitre. */
export function physiqueChimieChapterPath(chapter: { id: string }) {
  return `${PHYSIQUE_CHIMIE_MPSI_COURSE.path}/${chapter.id}`;
}
