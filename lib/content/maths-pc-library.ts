import { MATHS_PSI_LIBRARY_CHAPTERS } from "./maths-psi-library";

/**
 * Sommaire compact du cours de maths PC.
 *
 * Le programme PC reprend les chapitres du cours PSI ; seul le chemin de base
 * change pour les pages dédiées `/cours/maths-pc`.
 */
export type MathsPcLibraryChapter = {
  id: string;
  number: number;
  semester: 1 | 2;
  title: string;
  subtitle?: string;
};

export const MATHS_PC_COURSE_PATH = "/cours/maths-pc";

export const MATHS_PC_LIBRARY_CHAPTERS: readonly MathsPcLibraryChapter[] =
  MATHS_PSI_LIBRARY_CHAPTERS;
