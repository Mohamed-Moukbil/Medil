import { MATHS_MP_CHAPTERS } from "./maths-mp";
import type { MathsCourseChapter } from "./maths-commun-types";

/**
 * Programme de mathématiques MPI.
 *
 * Le programme de mathématiques MPI est commun avec celui de MP : on réutilise
 * donc les vingt chapitres riches du cours MP, avec la même progression et le
 * même contenu détaillé. Les pages dédiées MPI utilisent les URL `/cours/maths-mpi`.
 */
export const MATHS_MPI_CHAPTERS: MathsCourseChapter[] = MATHS_MP_CHAPTERS;

export const MATHS_MPI_SEMESTER_1 = MATHS_MPI_CHAPTERS.filter(
  (chapter) => chapter.semester === 1,
);

export const MATHS_MPI_SEMESTER_2 = MATHS_MPI_CHAPTERS.filter(
  (chapter) => chapter.semester === 2,
);

export const MATHS_MPI_SEMESTERS = [
  {
    number: 1 as const,
    title: "Premier semestre",
    eyebrow: "Chapitres 1 à 10",
    chapters: MATHS_MPI_SEMESTER_1,
  },
  {
    number: 2 as const,
    title: "Deuxième semestre",
    eyebrow: "Chapitres 11 à 20",
    chapters: MATHS_MPI_SEMESTER_2,
  },
];

export const MATHS_MPI_COURSE = {
  title: "Mathématiques — programme MPI",
  shortTitle: "Maths MPI",
  description:
    "Le cours complet de mathématiques du programme MPI : vingt chapitres détaillés, de l’algèbre et la réduction aux séries, à l’intégration, aux probabilités et au calcul différentiel, avec les définitions, les preuves, les méthodes et les figures.",
  path: "/cours/maths-mpi",
  levelLabel: "MPI",
  chapterCount: MATHS_MPI_CHAPTERS.length,
  duration: "6 h",
  formula: "\\chi_u(X)=\\det(XI-u)=\\prod_{\\lambda}\\left(X-\\lambda\\right)^{m_\\lambda}",
  sources: [
    {
      name: "prepas.org",
      label: "Programme officiel de mathématiques MP / MPI",
      url: "https://prepas.org/ups.php?document=85",
    },
  ],
};

export function getMathsMpiChapter(id: string) {
  return MATHS_MPI_CHAPTERS.find((chapter) => chapter.id === id) ?? null;
}

export function getMathsMpiChapterNeighbours(id: string) {
  const index = MATHS_MPI_CHAPTERS.findIndex((chapter) => chapter.id === id);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? MATHS_MPI_CHAPTERS[index - 1] : null,
    next: index < MATHS_MPI_CHAPTERS.length - 1 ? MATHS_MPI_CHAPTERS[index + 1] : null,
  };
}

/** URL de la page dédiée à un chapitre. */
export function mathsMpiChapterPath(chapter: { id: string }) {
  return `${MATHS_MPI_COURSE.path}/${chapter.id}`;
}
