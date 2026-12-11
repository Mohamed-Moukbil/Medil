import type { MathsRichChapterContent } from "./maths-rich-types";

/** Identifiants des figures affichées dans le cours de maths MPSI / MP2I. */
export type MathsFigureId =
  | "venn"
  | "unit-circle"
  | "complex-plane"
  | "epsilon-band"
  | "convexity"
  | "linear-system"
  | "vector-plane"
  | "change-basis"
  | "determinant"
  | "probability-tree"
  | "projection"
  | "level-curves";

export type MathsCourseSection = {
  id: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  formula: string;
  note: string;
  figure?: MathsFigureId;
};

export type MathsCourseChapter = {
  id: string;
  number: number;
  semester: 1 | 2;
  title: string;
  /** Découpage officiel du programme (A, B, C…). */
  subtitle?: string;
  tag: "Fondements" | "Algèbre" | "Analyse" | "Probabilités";
  objectives: string[];
  /** Format compact historique. Vide quand le chapitre utilise `richContent`. */
  sections: MathsCourseSection[];
  /**
   * Contenu éditorial riche (définitions, théorèmes, preuves, méthodes…).
   * Quand il est présent, il remplace les sections compactes à l’affichage.
   */
  richContent?: MathsRichChapterContent;
};
