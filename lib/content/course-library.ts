import bertaulData from "./bertault-courses.json";
import { isSupLevel, SUP_LEVELS, type SupLevel } from "./taxonomy";

/**
 * Bibliothèque de cours du sup.
 *
 * Les cours Medil seront ajoutés au fil de l'eau. En attendant, la page
 * agrège les polycopiés de deux professeurs de première année :
 *
 * - Alain Troesch (Louis-le-Grand, MP2I), en cinq grandes parties ;
 * - Christophe Bertault (Henri-IV, MPSI), chapitre par chapitre, avec les
 *   exercices et les indications.
 *
 * Les PDF restent hébergés par leurs auteurs : on ne conserve ici que le
 * sommaire, les liens et les métadonnées utiles à l'affichage.
 */

export const COURSE_SOURCE_IDS = ["medil", "louis-le-grand", "henri-iv"] as const;
export type CourseSourceId = (typeof COURSE_SOURCE_IDS)[number];

/** Matières ouvertes dans la bibliothèque de cours du sup. */
export const COURSE_SUBJECTS = ["Maths", "Physique"] as const;
export type CourseSubject = (typeof COURSE_SUBJECTS)[number];

export const COURSE_LEVELS = SUP_LEVELS;
export type CourseLevel = SupLevel;

export type CourseDocumentKind = "course" | "exercises" | "hints";

export type CourseDocument = {
  kind: CourseDocumentKind;
  label: string;
  url: string;
  pages?: number | null;
};

export type CourseChapter = {
  id: string;
  number: number | null;
  eyebrow: string;
  title: string;
  documents: CourseDocument[];
};

export type CourseCollection = {
  id: string;
  title: string;
  chapters: CourseChapter[];
};

export type CourseSource = {
  id: CourseSourceId;
  name: string;
  school: string;
  teacher: string;
  mark: string;
  tone: "lime" | "sky" | "peach";
  subjects: readonly CourseSubject[];
  levels: readonly CourseLevel[];
  description: string;
  sourceUrl: string | null;
  sourceLabel: string;
  status: "published" | "soon";
  collections: CourseCollection[];
};

type BertaulData = {
  version: number;
  generatedAt: string;
  sourceUrl: string;
  chapters: CourseChapter[];
};

const bertaul = bertaulData as unknown as BertaulData;

const TROESCH_SOURCE_URL = "http://alain.troesch.free.fr/2023/";

const TROESCH_CHAPTERS: CourseChapter[] = [
  {
    id: "fondements",
    number: 1,
    eyebrow: "Partie 1",
    title: "Fondements",
    documents: [
      {
        kind: "course",
        label: "Cours",
        url: "http://alain.troesch.free.fr/2023/Fichiers/coursMP2I-fondements.pdf",
        pages: 131,
      },
    ],
  },
  {
    id: "analyse",
    number: 2,
    eyebrow: "Partie 2",
    title: "Analyse",
    documents: [
      {
        kind: "course",
        label: "Cours",
        url: "http://alain.troesch.free.fr/2023/Fichiers/coursMP2I-analyse.pdf",
        pages: 181,
      },
    ],
  },
  {
    id: "algebre",
    number: 3,
    eyebrow: "Partie 3",
    title: "Algèbre",
    documents: [
      {
        kind: "course",
        label: "Cours",
        url: "http://alain.troesch.free.fr/2023/Fichiers/coursMP2I-algebre.pdf",
        pages: 116,
      },
    ],
  },
  {
    id: "algebre-2",
    number: 4,
    eyebrow: "Partie 4",
    title: "Algèbre 2",
    documents: [
      {
        kind: "course",
        label: "Cours",
        url: "http://alain.troesch.free.fr/2023/Fichiers/coursMP2I-algebre2.pdf",
        pages: 107,
      },
    ],
  },
  {
    id: "probabilites",
    number: 5,
    eyebrow: "Partie 5",
    title: "Probabilités",
    documents: [
      {
        kind: "course",
        label: "Cours",
        url: "http://alain.troesch.free.fr/2023/Fichiers/coursMP2I-proba.pdf",
        pages: 52,
      },
    ],
  },
];

export const COURSE_SOURCES: readonly CourseSource[] = [
  {
    id: "medil",
    name: "Medil",
    school: "Cours Medil",
    teacher: "L’équipe Medil",
    mark: "M",
    tone: "lime",
    subjects: COURSE_SUBJECTS,
    levels: COURSE_LEVELS,
    description: "Nos propres polycopiés, en cours de rédaction avec l’équipe.",
    sourceUrl: null,
    sourceLabel: "MEDIL",
    status: "soon",
    collections: [],
  },
  {
    id: "louis-le-grand",
    name: "Louis-le-Grand",
    school: "Lycée Louis-le-Grand",
    teacher: "Alain Troesch",
    mark: "LLG",
    tone: "sky",
    subjects: ["Maths"],
    levels: ["MP2I"],
    description: "Le cours de mathématiques MP2I, découpé en cinq grandes parties.",
    sourceUrl: TROESCH_SOURCE_URL,
    sourceLabel: "alain.troesch.free.fr",
    status: "published",
    collections: [
      {
        id: "mp2i",
        title: "Cours MP2I",
        chapters: TROESCH_CHAPTERS,
      },
    ],
  },
  {
    id: "henri-iv",
    name: "Henri-IV",
    school: "Lycée Henri-IV",
    teacher: "Christophe Bertault",
    mark: "H4",
    tone: "peach",
    subjects: ["Maths"],
    levels: ["MPSI"],
    description:
      "Les chapitres de MPSI, avec le cours, les exercices et les indications pour chaque chapitre.",
    sourceUrl: bertaul.sourceUrl,
    sourceLabel: "christophebertault.fr",
    status: "published",
    collections: [
      {
        id: "mpsi",
        title: "Cours MPSI",
        chapters: bertaul.chapters,
      },
    ],
  },
];

export type CourseFilters = {
  source: CourseSourceId | null;
  subject: CourseSubject | null;
  level: CourseLevel | null;
};

export const EMPTY_COURSE_FILTERS: CourseFilters = {
  source: null,
  subject: null,
  level: null,
};

/** Nombre de chapitres et de documents d’une source. */
export function countSourceContent(source: CourseSource) {
  let chapters = 0;
  let documents = 0;

  for (const collection of source.collections) {
    chapters += collection.chapters.length;
    for (const chapter of collection.chapters) documents += chapter.documents.length;
  }

  return { chapters, documents };
}

export const COURSE_TOTAL_CHAPTERS = COURSE_SOURCES.reduce(
  (total, source) => total + countSourceContent(source).chapters,
  0,
);

export const COURSE_TOTAL_DOCUMENTS = COURSE_SOURCES.reduce(
  (total, source) => total + countSourceContent(source).documents,
  0,
);

export const COURSE_PUBLISHED_SOURCES = COURSE_SOURCES.filter((source) => source.status === "published");

export function getCourseSource(id: CourseSourceId) {
  return COURSE_SOURCES.find((source) => source.id === id) ?? null;
}

export function isCourseSubject(value: unknown): value is CourseSubject {
  return typeof value === "string" && (COURSE_SUBJECTS as readonly string[]).includes(value);
}

export function parseCourseFilters(
  params: Record<string, string | string[] | undefined> = {},
): CourseFilters {
  const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);
  const sourceValue = first(params.source) ?? first(params.provider);
  const subjectValue = first(params.subject);
  const levelValue = first(params.level);

  return {
    source: (COURSE_SOURCE_IDS as readonly string[]).includes(sourceValue ?? "")
      ? (sourceValue as CourseSourceId)
      : null,
    subject: isCourseSubject(subjectValue) ? subjectValue : null,
    level: isSupLevel(levelValue) ? levelValue : null,
  };
}

/** Sérialise les filtres dans l’ordre source → matière → niveau. */
export function courseFilterHref(filters: CourseFilters) {
  const params = new URLSearchParams();
  if (filters.source) params.set("source", filters.source);
  if (filters.subject) params.set("subject", filters.subject);
  if (filters.level) params.set("level", filters.level);
  const query = params.toString();
  return query ? `/cours?${query}` : "/cours";
}

/**
 * Change la matière ou le niveau.
 *
 * Si la source active ne couvre pas le nouveau filtre, on la retire plutôt
 * que d’afficher une combinaison impossible.
 */
export function courseFacetHref(filters: CourseFilters, updates: Partial<CourseFilters>) {
  const next = { ...filters, ...updates };
  let source = next.source;

  if (source) {
    const selected = getCourseSource(source);
    if (
      selected &&
      ((next.subject && !selected.subjects.includes(next.subject)) ||
        (next.level && !selected.levels.includes(next.level)))
    ) {
      source = null;
    }
  }

  return courseFilterHref({ ...next, source });
}

/**
 * Sélectionne une source. On conserve la matière et le niveau seulement s’ils
 * sont couverts par la source choisie ; cliquer sur la source active la retire.
 */
export function courseSourceHref(filters: CourseFilters, sourceId: CourseSourceId) {
  const source = getCourseSource(sourceId);
  if (!source) return courseFilterHref(filters);

  if (filters.source === sourceId) {
    return courseFilterHref({ ...filters, source: null });
  }

  return courseFilterHref({
    source: sourceId,
    subject: filters.subject && source.subjects.includes(filters.subject) ? filters.subject : null,
    level: filters.level && source.levels.includes(filters.level) ? filters.level : null,
  });
}

/** Sources publiées qui répondent aux filtres matière/niveau/source. */
export function getCourseCatalogs(filters: CourseFilters) {
  return COURSE_PUBLISHED_SOURCES.filter((source) => {
    if (filters.source && source.id !== filters.source) return false;
    if (filters.subject && !source.subjects.includes(filters.subject)) return false;
    if (filters.level && !source.levels.includes(filters.level)) return false;
    return true;
  });
}

export function countFilteredChapters(filters: CourseFilters) {
  return getCourseCatalogs(filters).reduce(
    (total, source) => total + countSourceContent(source).chapters,
    0,
  );
}

/**
 * Comptes par matière et par niveau, calculés sans appliquer le filtre
 * correspondant (comme dans le panneau de filtres des concours).
 */
export function courseFacetCounts(filters: CourseFilters) {
  const bySubject = COURSE_SUBJECTS.map((subject) => ({
    subject,
    count: getCourseCatalogs({ ...filters, subject }).reduce(
      (total, source) => total + countSourceContent(source).chapters,
      0,
    ),
  }));

  const byLevel = COURSE_LEVELS.map((level) => ({
    level,
    count: getCourseCatalogs({ ...filters, level }).reduce(
      (total, source) => total + countSourceContent(source).chapters,
      0,
    ),
  }));

  return { bySubject, byLevel };
}
