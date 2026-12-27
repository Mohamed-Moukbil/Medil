import type { CourseLevel } from "./course-filter-state";
import type { Subject } from "./taxonomy";

/** Sources éditoriales et externes de la banque d’entraînement. */
export const PRACTICE_SOURCE_IDS = [
  "medil",
  "henri-iv",
  "bibmath",
  "exo7",
  "maths-france",
  "troesch",
  "cpge-paradise",
  "cpge-dupuydelome",
] as const;
export type PracticeSourceId = (typeof PRACTICE_SOURCE_IDS)[number];

export type PracticeSourceTone = "lime" | "sky" | "peach" | "butter" | "mint" | "lilac";

export type PracticeSource = {
  id: PracticeSourceId;
  name: string;
  shortName: string;
  mark: string;
  tone: PracticeSourceTone;
  /** Icône locale du site source, quand un favicon exploitable existe. */
  icon: string | null;
  url: string;
  description: string;
};

export const PRACTICE_SOURCES: readonly PracticeSource[] = [
  {
    id: "medil",
    name: "Medil",
    shortName: "Medil",
    mark: "M",
    tone: "lime",
    icon: "/brand/medil-bimi.svg",
    url: "/cours",
    description: "Exercices et problèmes rédigés par l’équipe Medil, alignés chapitre par chapitre sur les cours.",
  },
  {
    id: "henri-iv",
    name: "Henri-IV · Bertault",
    shortName: "Henri-IV",
    mark: "H",
    tone: "sky",
    icon: "/resources/icons/christophebertault.fr.png",
    url: "https://christophebertault.fr/cours-et-exercices/",
    description: "Fiches d’exercices de Christophe Bertault, professeur de mathématiques au lycée Henri-IV.",
  },
  {
    id: "bibmath",
    name: "Bibmath",
    shortName: "Bibmath",
    mark: "B",
    tone: "peach",
    icon: "/resources/icons/bibmath.net.png",
    url: "https://www.bibmath.net/",
    description: "Bibliothèque de mathématiques : exercices et problèmes classiques de CPGE.",
  },
  {
    id: "exo7",
    name: "Exo7",
    shortName: "Exo7",
    mark: "E",
    tone: "butter",
    icon: "/resources/icons/exo7.emath.fr.png",
    url: "https://exo7.emath.fr/",
    description: "Exercices et cours de mathématiques libres pour le supérieur et les classes préparatoires.",
  },
  {
    id: "maths-france",
    name: "Maths-France",
    shortName: "Maths-France",
    mark: "MF",
    tone: "mint",
    icon: "/resources/icons/maths-france.fr.png",
    url: "https://www.maths-france.fr/",
    description: "Annales de concours et fiches de synthèse en mathématiques pour la spé.",
  },
  {
    id: "troesch",
    name: "Alain Troesch · Louis-le-Grand",
    shortName: "Troesch",
    mark: "T",
    tone: "lilac",
    icon: "/resources/icons/alain.troesch.free.fr.png",
    url: "http://alain.troesch.free.fr/problemesMPSI.html",
    description: "Sélection de problèmes de mathématiques MPSI / MP2I d’Alain Troesch, au format PDF.",
  },
  {
    id: "cpge-paradise",
    name: "CPGE Paradise",
    shortName: "Paradise",
    mark: "P",
    tone: "sky",
    icon: "/resources/icons/cpge-paradise.com.png",
    url: "https://cpge-paradise.com/",
    description: "Cours, DS et exercices de maths et de physique pour les classes préparatoires.",
  },
  {
    id: "cpge-dupuydelome",
    name: "CPGE Dupuy de Lôme",
    shortName: "Dupuy",
    mark: "D",
    tone: "peach",
    icon: null,
    url: "https://www.cpgedupuydelome.fr/",
    description: "TD, colles et documents de maths, physique et informatique de CPGE.",
  },
];

const SOURCES_BY_ID = new Map(PRACTICE_SOURCES.map((source) => [source.id, source]));

export function getPracticeSource(id: PracticeSourceId): PracticeSource {
  return SOURCES_BY_ID.get(id) ?? PRACTICE_SOURCES[0];
}

export const PRACTICE_DIFFICULTIES = [1, 2, 3, 4, 5] as const;
export type PracticeDifficulty = (typeof PRACTICE_DIFFICULTIES)[number];

export const PRACTICE_DIFFICULTY_META: Record<
  PracticeDifficulty,
  { label: string; shortLabel: string; description: string }
> = {
  1: {
    label: "Découverte",
    shortLabel: "Facile",
    description: "Application directe du cours pour prendre confiance.",
  },
  2: {
    label: "Entraînement",
    shortLabel: "Moyen",
    description: "Un ou deux réflexes à combiner, niveau DS standard.",
  },
  3: {
    label: "Approfondissement",
    shortLabel: "Difficile",
    description: "Exercice de colle ou de concours, rédaction exigeante.",
  },
  4: {
    label: "Excellence",
    shortLabel: "Très difficile",
    description: "Problème complet, plusieurs idées et calculs techniques.",
  },
  5: {
    label: "Défi",
    shortLabel: "Défi",
    description: "Question de concours très sélective ou oral de haut niveau.",
  },
};

export type PracticeExercise = {
  id: string;
  title: string;
  subject: Subject;
  levels: readonly CourseLevel[];
  chapters: readonly string[];
  source: PracticeSourceId;
  origin?: string;
  difficulty: PracticeDifficulty;
  minutes: number;
  equation?: string;
  teaser: string;
  statement: string;
  hint?: string;
  tags?: readonly string[];
  url?: string;
  pdfUrl?: string;
  indicationsUrl?: string;
  kind?: "exercise" | "sheet";
  reference?: boolean;
  verified?: boolean;
};

export type PracticeProblem = {
  id: string;
  title: string;
  subject: Subject;
  levels: readonly CourseLevel[];
  chapters: readonly string[];
  source: PracticeSourceId;
  origin?: string;
  theme: string;
  difficulty: PracticeDifficulty;
  duration: string;
  pages?: number;
  bytes?: number;
  teaser: string;
  statement?: string;
  hint?: string;
  tags?: readonly string[];
  url?: string;
  pdfUrl?: string;
  pdfFile?: string;
  reference?: boolean;
  verified?: boolean;
  kind?: "problem" | "pdf";
};

export function difficultyLabel(difficulty: PracticeDifficulty) {
  return PRACTICE_DIFFICULTY_META[difficulty].label;
}
