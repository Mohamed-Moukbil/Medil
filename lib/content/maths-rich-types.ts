/**
 * Contenu riche d’un chapitre de cours.
 *
 * Ce format reprend la structure éditoriale des cours rédigés hors de Medil :
 * un chapitre se découpe en parties, elles-mêmes découpées en sous-parties,
 * qui contiennent des blocs typés (définition, théorème, preuve, remarque…).
 *
 * Les chapitres historiques gardent leur format compact `MathsCourseSection` ;
 * un chapitre peut basculer vers ce format riche sans changer le reste du
 * catalogue.
 */

export type MathsRichItem = {
  name?: string;
  /** Formule déjà rendue par KaTeX, avec ou sans délimiteurs `$`. */
  latex?: string;
  reading?: string;
  description?: string;
  content?: string;
};

export type MathsRichExample = {
  title?: string;
  statement?: string;
  solution?: string;
  negation?: string;
};

export type MathsRichBlockType =
  | "definition"
  | "examples"
  | "truth_table"
  | "warning"
  | "writing_tip"
  | "proposition"
  | "proof"
  | "remark"
  | "method"
  | "text"
  | "example"
  | "theorem"
  | "illustration"
  | "counterexample";

export type MathsRichBlock = {
  type: MathsRichBlockType;
  number?: number;
  title?: string;
  /** Bloc visé par une démonstration, par exemple « Proposition 1 ». */
  target?: string;
  content?: string;
  intro?: string;
  statement?: string;
  solution?: string;
  negation?: string;
  items?: (string | MathsRichItem)[];
  steps?: (string | MathsRichItem)[];
  headers?: string[];
  rows?: string[][];
  caption?: string;
  description?: string;
  format?: string;
  svg?: string;
  example?: MathsRichExample;
};

export type MathsRichSubsection = {
  id: string;
  title: string;
  blocks: MathsRichBlock[];
};

export type MathsRichSection = {
  id: string;
  title: string;
  subsections: MathsRichSubsection[];
};

export type MathsRichChapterContent = {
  introduction: string;
  sections: MathsRichSection[];
};
