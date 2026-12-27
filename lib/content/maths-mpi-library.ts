import { MATHS_MP_LIBRARY_CHAPTERS } from "./maths-mp-library";

/**
 * Sommaire compact du cours de maths MPI.
 *
 * Le programme MPI étant commun avec MP, le sommaire reprend exactement les
 * métadonnées du cours MP. Seul le chemin de base change.
 */
export type MathsMpiLibraryChapter = {
  id: string;
  number: number;
  semester: 1 | 2;
  title: string;
  subtitle?: string;
};

export const MATHS_MPI_COURSE_PATH = "/cours/maths-mpi";

export const MATHS_MPI_LIBRARY_CHAPTERS: readonly MathsMpiLibraryChapter[] =
  MATHS_MP_LIBRARY_CHAPTERS;
