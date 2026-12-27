import type { CourseLevel } from "./course-filter-state";
import type { Subject } from "./taxonomy";
import { MATHS_LIBRARY_CHAPTERS } from "./maths-commun-library";
import { MATHS_PCSI_LIBRARY_CHAPTERS } from "./maths-pcsi-library";
import { MATHS_MP_LIBRARY_CHAPTERS } from "./maths-mp-library";
import { MATHS_MPI_LIBRARY_CHAPTERS } from "./maths-mpi-library";
import { MATHS_PSI_LIBRARY_CHAPTERS } from "./maths-psi-library";
import { MATHS_PC_LIBRARY_CHAPTERS } from "./maths-pc-library";
import { PHYSIQUE_CHIMIE_MPSI_CHAPTERS } from "./physique-chimie-mpsi";
import { PHYSIQUE_CHIMIE_PCSI_CHAPTERS } from "./physique-chimie-pcsi";
import { PHYSIQUE_CHIMIE_MP2I_CHAPTERS } from "./physique-chimie-mp2i";
import { PHYSIQUE_MP_CHAPTERS } from "./physique-mp";
import { PHYSIQUE_MPI_CHAPTERS } from "./physique-mpi";
import { PHYSIQUE_PSI_CHAPTERS } from "./physique-psi";
import { PHYSIQUE_PC_CHAPTERS } from "./physique-pc";
import { INFORMATIQUE_MPSI_PCSI_CHAPTERS } from "./informatique-mpsi-pcsi";
import { INFORMATIQUE_MP2I_CHAPTERS } from "./informatique-mp2i";
import { INFORMATIQUE_MP_CHAPTERS } from "./informatique-mp";
import { INFORMATIQUE_MPI_CHAPTERS } from "./informatique-mpi";
import { INFORMATIQUE_PSI_CHAPTERS } from "./informatique-psi";
import { INFORMATIQUE_PC_CHAPTERS } from "./informatique-pc";

type ChapterLike = { id: string; title: string };

function indexChapters(chapters: readonly ChapterLike[]) {
  return new Map(chapters.map((chapter) => [chapter.id, chapter.title]));
}

const COURSE_CHAPTERS: Record<string, Map<string, string>> = {
  "maths-MPSI": indexChapters(MATHS_LIBRARY_CHAPTERS),
  "maths-MP2I": indexChapters(MATHS_LIBRARY_CHAPTERS),
  "maths-PCSI": indexChapters(MATHS_PCSI_LIBRARY_CHAPTERS),
  "maths-MP": indexChapters(MATHS_MP_LIBRARY_CHAPTERS),
  "maths-MPI": indexChapters(MATHS_MPI_LIBRARY_CHAPTERS),
  "maths-PSI": indexChapters(MATHS_PSI_LIBRARY_CHAPTERS),
  "maths-PC": indexChapters(MATHS_PC_LIBRARY_CHAPTERS),
  "physique-MPSI": indexChapters(PHYSIQUE_CHIMIE_MPSI_CHAPTERS),
  "physique-PCSI": indexChapters(PHYSIQUE_CHIMIE_PCSI_CHAPTERS),
  "physique-MP2I": indexChapters(PHYSIQUE_CHIMIE_MP2I_CHAPTERS),
  "physique-MP": indexChapters(PHYSIQUE_MP_CHAPTERS),
  "physique-MPI": indexChapters(PHYSIQUE_MPI_CHAPTERS),
  "physique-PSI": indexChapters(PHYSIQUE_PSI_CHAPTERS),
  "physique-PC": indexChapters(PHYSIQUE_PC_CHAPTERS),
  "informatique-MPSI": indexChapters(INFORMATIQUE_MPSI_PCSI_CHAPTERS),
  "informatique-PCSI": indexChapters(INFORMATIQUE_MPSI_PCSI_CHAPTERS),
  "informatique-MP2I": indexChapters(INFORMATIQUE_MP2I_CHAPTERS),
  "informatique-MP": indexChapters(INFORMATIQUE_MP_CHAPTERS),
  "informatique-MPI": indexChapters(INFORMATIQUE_MPI_CHAPTERS),
  "informatique-PSI": indexChapters(INFORMATIQUE_PSI_CHAPTERS),
  "informatique-PC": indexChapters(INFORMATIQUE_PC_CHAPTERS),
};

const COURSE_PATHS: Record<string, string> = {
  "maths-MPSI": "/cours/maths-mpsi-mp2i",
  "maths-MP2I": "/cours/maths-mpsi-mp2i",
  "maths-PCSI": "/cours/maths-pcsi",
  "maths-MP": "/cours/maths-mp",
  "maths-MPI": "/cours/maths-mpi",
  "maths-PSI": "/cours/maths-psi",
  "maths-PC": "/cours/maths-pc",
  "physique-MPSI": "/cours/physique-chimie-mpsi",
  "physique-PCSI": "/cours/physique-chimie-pcsi",
  "physique-MP2I": "/cours/physique-chimie-mp2i",
  "physique-MP": "/cours/physique-mp",
  "physique-MPI": "/cours/physique-mpi",
  "physique-PSI": "/cours/physique-psi",
  "physique-PC": "/cours/physique-pc",
  "informatique-MPSI": "/cours/informatique-mpsi-pcsi",
  "informatique-PCSI": "/cours/informatique-mpsi-pcsi",
  "informatique-MP2I": "/cours/informatique-mp2i",
  "informatique-MP": "/cours/informatique-mp",
  "informatique-MPI": "/cours/informatique-mpi",
  "informatique-PSI": "/cours/informatique-psi",
  "informatique-PC": "/cours/informatique-pc",
};

const SUBJECT_LABEL: Record<Subject, string> = {
  Maths: "Maths",
  Physique: "Physique",
  Informatique: "Informatique",
};

export function getCourseLabel(subject: Subject, level: CourseLevel) {
  return `${SUBJECT_LABEL[subject]} ${level}`;
}

export function getCoursePath(subject: Subject, level: CourseLevel) {
  return COURSE_PATHS[`${subject}-${level}`] ?? "/cours";
}

export function getChapterTitle(subject: Subject, level: CourseLevel, chapterId: string) {
  return COURSE_CHAPTERS[`${subject}-${level}`]?.get(chapterId) ?? null;
}

export type PracticeCourseLink = {
  label: string;
  path: string;
  chapterTitle: string | null;
};

/** Lien vers le cours (et le chapitre) aligné sur une matière et une filière. */
export function getPracticeCourseLink(
  subject: Subject,
  levels: readonly CourseLevel[],
  chapters: readonly string[],
): PracticeCourseLink | null {
  for (const level of levels) {
    const coursePath = getCoursePath(subject, level);
    for (const chapterId of chapters) {
      const chapterTitle = getChapterTitle(subject, level, chapterId);
      if (chapterTitle) {
        return {
          label: getCourseLabel(subject, level),
          path: `${coursePath}/${chapterId}`,
          chapterTitle,
        };
      }
    }
    if (COURSE_PATHS[`${subject}-${level}`]) {
      return {
        label: getCourseLabel(subject, level),
        path: coursePath,
        chapterTitle: null,
      };
    }
  }
  return null;
}

/** Chapitres du cours Medil qui traitent au moins un exercice du catalogue. */
export function getPracticeChapterLabel(subject: Subject, level: CourseLevel, chapterId: string) {
  return getChapterTitle(subject, level, chapterId);
}
