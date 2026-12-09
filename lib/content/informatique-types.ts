/** Types du cours d’informatique du tronc commun MPSI / PCSI. */

export type ComputerScienceCourseSection = {
  id: string;
  kicker: string;
  title: string;
  paragraphs: string[];
  /** Formule ou pseudo-code affiché en display ; absent pour les sections descriptives. */
  formula?: string;
  note: string;
};

export type ComputerScienceCourseChapter = {
  id: string;
  /** Numéro officiel du programme, par exemple « 1.1 » ou « 3.2 ». */
  number: string;
  semester: 1 | 2;
  /** Numéro officiel du thème, de 1 à 3. */
  theme: number;
  themeTitle: string;
  title: string;
  objectives: string[];
  sections: ComputerScienceCourseSection[];
};
