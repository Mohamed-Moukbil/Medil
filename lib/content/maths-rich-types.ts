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
  | "corollary"
  | "proof"
  | "remark"
  | "method"
  | "text"
  | "example"
  | "exercise"
  | "theorem"
  | "illustration"
  /** Animation SVG (SMIL) ou GIF scientifique, utilisée par la physique. */
  | "animation"
  /** Bloc de code verbatim (informatique), rendu échappé dans un `<pre>`. */
  | "code"
  | "counterexample";

export type MathsRichBlock = {
  type: MathsRichBlockType;
  /** Numéro du résultat, ou libellé d’exercice (« Exercice 1 »). */
  number?: number | string;
  title?: string;
  /** Bloc visé par une démonstration, par exemple « Proposition 1 ». */
  target?: string;
  content?: string;
  intro?: string;
  /** Libellé libre d’un bloc (par exemple « Exercice 1 »). */
  label?: string;
  statement?: string;
  solution?: string;
  analysis?: string;
  negation?: string;
  items?: (string | MathsRichItem)[];
  steps?: (string | MathsRichItem)[];
  headers?: string[];
  rows?: string[][];
  caption?: string;
  description?: string;
  format?: string;
  page?: string;
  svg?: string;
  /** Source verbatim d’un bloc `code` (rendue échappée, jamais via le Markdown). */
  code?: string;
  /** Langage d’un bloc `code` (par exemple « python »), pour le libellé. */
  language?: string;
  /** URL publique d’un GIF animé (bloc `animation` servi depuis `public/`). */
  gif?: string;
  /** Dimensions intrinsèques du GIF, pour réserver son ratio avant chargement. */
  width?: number;
  height?: number;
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
  /** Introduction pédagogique propre à la partie. */
  intro?: string;
  subsections: MathsRichSubsection[];
};

export type MathsRichChapterContent = {
  introduction: string;
  sections: MathsRichSection[];
};
