/** Types du cours de physique-chimie. */

export type PhysicsCourseSection = {
  id: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  /** Formule affichée en display ; absente pour les sections purement descriptives. */
  formula?: string;
  note: string;
};

export type PhysicsCourseChapter = {
  id: string;
  /** Numéro officiel du programme, par exemple « 1.1 » ou « 4.1.1 ». */
  number: string;
  semester: 1 | 2;
  /** Numéro officiel du thème, de 1 à 4. */
  theme: number;
  themeTitle: string;
  title: string;
  objectives: string[];
  sections: PhysicsCourseSection[];
  /** Identifiants des sections officielles rattachées (4.1.1, 1.7.2…). */
  parts?: string[];
  /** Matière de la fiche, pour distinguer physique et chimie en PCSI. */
  subject?: "Physique" | "Chimie";
  /** Option(s) de deuxième année concernée(s) pour la chimie. */
  option?: "PC" | "PSI" | "PC et PSI" | "SI";
  /** Numéro du même chapitre dans l'autre option de deuxième année. */
  alternateNumber?: string;
};
