import bertaulData from "./bertault-courses.json";
import { INFORMATIQUE_MP2I_CHAPTERS, INFORMATIQUE_MP2I_COURSE } from "./informatique-mp2i";
import { INFORMATIQUE_MPSI_PCSI_CHAPTERS, INFORMATIQUE_MPSI_PCSI_COURSE } from "./informatique-mpsi-pcsi";
import { MATHS_LIBRARY_CHAPTERS } from "./maths-commun-library";
import { MATHS_PCSI_COURSE_PATH, MATHS_PCSI_LIBRARY_CHAPTERS } from "./maths-pcsi-library";
import {
  PHYSIQUE_CHIMIE_MPSI_CHAPTERS,
  PHYSIQUE_CHIMIE_MPSI_COURSE,
} from "./physique-chimie-mpsi";
import {
  PHYSIQUE_CHIMIE_MP2I_CHAPTERS,
  PHYSIQUE_CHIMIE_MP2I_COURSE,
} from "./physique-chimie-mp2i";
import {
  PHYSIQUE_CHIMIE_PCSI_CHAPTERS,
  PHYSIQUE_CHIMIE_PCSI_COURSE,
} from "./physique-chimie-pcsi";
import { buildMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import {
  COURSE_LEVELS,
  COURSE_SUBJECTS,
  computeCourseFacetCounts,
  courseFilterHref,
  matchesCourseFilterItem,
  type CourseFilterItem,
  type CourseFilters,
  type CourseLevel,
  type CourseSourceId,
  type CourseSubject,
} from "./course-filter-state";

/**
 * Bibliothèque de cours du sup.
 *
 * La page agrège trois sources complémentaires :
 *
 * - Medil, qui rassemble les programmes officiels de toutes les filières
 *   scientifiques, du sup à la spé ;
 * - Alain Troesch (Louis-le-Grand, MP2I), en cinq grandes parties ;
 * - Christophe Bertault (Henri-IV, MPSI / MP2I — même programme de maths),
 *   chapitre par chapitre.
 *
 * Les PDF restent hébergés par leurs auteurs ou par prepas.org : on ne
 * conserve ici que les sommaires, les liens et les métadonnées utiles à
 * l’affichage.
 */

export {
  COURSE_LEVELS,
  COURSE_SOURCE_IDS,
  COURSE_SUBJECTS,
  EMPTY_COURSE_FILTERS,
  computeCourseFacetCounts,
  countActiveCourseFilters,
  courseFilterHref,
  matchesCourseFilterItem,
  parseCourseFilters,
} from "./course-filter-state";
export type {
  CourseFacetCounts,
  CourseFilterItem,
  CourseFilters,
  CourseLevel,
  CourseSourceId,
  CourseSubject,
} from "./course-filter-state";

export type CourseDocumentKind = "course" | "programme" | "exercices";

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
  /** Nom complet de la filière pour les programmes officiels. */
  subtitle?: string;
  /** Matières couvertes ; par défaut, celles de la source. */
  subjects?: readonly CourseSubject[];
  /** Filières couvertes ; par défaut, celles de la source. */
  levels?: readonly CourseLevel[];
  documents: CourseDocument[];
};

export type CourseCollection = {
  id: string;
  title: string;
  /** Page qui présente la collection en entier, quand elle existe. */
  href?: string;
  chapters: CourseChapter[];
};

export type CourseAttribution = {
  prefix: string;
  name: string;
  url: string;
  suffix: string;
  siteLabel: string;
};

export type CourseSource = {
  id: CourseSourceId;
  name: string;
  school: string;
  teacher: string;
  mark: string;
  tone: "lime" | "sky" | "peach";
  logo: string | null;
  /** Libellé compact des niveaux, pour les cartes et les en-têtes. */
  levelLabel: string;
  subjects: readonly CourseSubject[];
  levels: readonly CourseLevel[];
  description: string;
  sourceUrl: string | null;
  sourceLabel: string;
  attribution: CourseAttribution | null;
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
const MINISTRY_PROGRAMMES_URL = "https://www.education.gouv.fr/pid285/bulletin_officiel.html?pid_bo=40147";
const PREPAS_PROGRAMMES_URL = "https://prepas.org/ups.php?rubrique=53";

const programmeUrl = (documentId: number) => `https://prepas.org/ups.php?document=${documentId}`;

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

const MEDIL_PROGRAMME_CHAPTERS: CourseChapter[] = [
  {
    id: "mpsi",
    number: 1,
    eyebrow: "Programme officiel 2021",
    title: "MPSI",
    subtitle: "Maths, physique et sciences de l’ingénieur",
    levels: ["MPSI"],
    subjects: ["Maths", "Physique", "Informatique"],
    documents: [
      {
        kind: "programme",
        label: "Maths",
        url: programmeUrl(69),
        pages: 37,
      },
      {
        kind: "programme",
        label: "Physique-chimie",
        url: programmeUrl(71),
        pages: 43,
      },
      {
        kind: "programme",
        label: "Informatique",
        url: programmeUrl(72),
        pages: 11,
      },
      {
        kind: "programme",
        label: "Sciences industrielles",
        url: programmeUrl(11),
        pages: 18,
      },
      {
        kind: "programme",
        label: "Option informatique",
        url: programmeUrl(70),
        pages: 11,
      },
    ],
  },
  {
    id: "mp2i",
    number: 2,
    eyebrow: "Programme officiel 2021",
    title: "MP2I",
    subtitle: "Maths, physique, ingénierie et informatique",
    levels: ["MP2I"],
    subjects: ["Maths", "Physique", "Informatique"],
    documents: [
      {
        kind: "programme",
        label: "Maths",
        url: programmeUrl(69),
        pages: 37,
      },
      {
        kind: "programme",
        label: "Physique-chimie",
        url: programmeUrl(74),
        pages: 38,
      },
      {
        kind: "programme",
        label: "Informatique",
        url: programmeUrl(73),
        pages: 25,
      },
      {
        kind: "programme",
        label: "Sciences industrielles",
        url: programmeUrl(84),
        pages: 19,
      },
    ],
  },
  {
    id: "pcsi",
    number: 3,
    eyebrow: "Programme officiel 2021",
    title: "PCSI",
    subtitle: "Physique, chimie et sciences de l’ingénieur",
    levels: ["PCSI"],
    subjects: ["Maths", "Physique", "Informatique"],
    documents: [
      {
        kind: "programme",
        label: "Maths",
        url: programmeUrl(14),
        pages: 33,
      },
      {
        kind: "programme",
        label: "Physique",
        url: programmeUrl(15),
        pages: 37,
      },
      {
        kind: "programme",
        label: "Chimie",
        url: programmeUrl(13),
        pages: 35,
      },
      {
        kind: "programme",
        label: "Sciences industrielles",
        url: programmeUrl(16),
        pages: 20,
      },
      {
        kind: "programme",
        label: "Informatique",
        url: programmeUrl(72),
        pages: 11,
      },
    ],
  },
  {
    id: "mp",
    number: 4,
    eyebrow: "Programme officiel 2021",
    title: "MP",
    subtitle: "Mathématiques et physique",
    levels: ["MP"],
    subjects: ["Maths", "Physique", "Informatique"],
    documents: [
      {
        kind: "programme",
        label: "Maths",
        url: programmeUrl(85),
        pages: 29,
      },
      {
        kind: "programme",
        label: "Physique-chimie",
        url: programmeUrl(87),
        pages: 33,
      },
      {
        kind: "programme",
        label: "Informatique",
        url: programmeUrl(72),
        pages: 11,
      },
      {
        kind: "programme",
        label: "Sciences industrielles",
        url: programmeUrl(11),
        pages: 18,
      },
      {
        kind: "programme",
        label: "Option informatique",
        url: programmeUrl(86),
        pages: 11,
      },
    ],
  },
  {
    id: "mpi",
    number: 5,
    eyebrow: "Programme officiel 2021",
    title: "MPI",
    subtitle: "Mathématiques, physique et informatique",
    levels: ["MPI"],
    subjects: ["Maths", "Physique", "Informatique"],
    documents: [
      {
        kind: "programme",
        label: "Maths",
        url: programmeUrl(85),
        pages: 29,
      },
      {
        kind: "programme",
        label: "Physique-chimie",
        url: programmeUrl(89),
        pages: 31,
      },
      {
        kind: "programme",
        label: "Informatique",
        url: programmeUrl(88),
        pages: 25,
      },
    ],
  },
  {
    id: "pc",
    number: 6,
    eyebrow: "Programme officiel 2021",
    title: "PC",
    subtitle: "Physique et chimie",
    levels: ["PC"],
    subjects: ["Maths", "Physique", "Informatique"],
    documents: [
      {
        kind: "programme",
        label: "Maths",
        url: programmeUrl(91),
        pages: 23,
      },
      {
        kind: "programme",
        label: "Physique",
        url: programmeUrl(92),
        pages: 35,
      },
      {
        kind: "programme",
        label: "Chimie",
        url: programmeUrl(90),
        pages: 32,
      },
      {
        kind: "programme",
        label: "Informatique",
        url: programmeUrl(72),
        pages: 11,
      },
    ],
  },
  {
    id: "psi",
    number: 7,
    eyebrow: "Programme officiel 2021",
    title: "PSI",
    subtitle: "Physique et sciences de l’ingénieur",
    levels: ["PSI"],
    subjects: ["Maths", "Physique", "Informatique"],
    documents: [
      {
        kind: "programme",
        label: "Maths",
        url: programmeUrl(93),
        pages: 26,
      },
      {
        kind: "programme",
        label: "Physique-chimie",
        url: programmeUrl(94),
        pages: 44,
      },
      {
        kind: "programme",
        label: "Sciences industrielles",
        url: programmeUrl(16),
        pages: 20,
      },
      {
        kind: "programme",
        label: "Informatique",
        url: programmeUrl(72),
        pages: 11,
      },
    ],
  },
];

const MEDIL_MATHS_CHAPTERS: CourseChapter[] = MATHS_LIBRARY_CHAPTERS.map((entry) => {
  return {
    id: `maths-${entry.id}`,
    number: entry.number,
    eyebrow: `Semestre ${entry.semester} · Chapitre ${entry.number}`,
    title: entry.title,
    subtitle: entry.subtitle,
    levels: ["MPSI", "MP2I"],
    subjects: ["Maths"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `/cours/maths-mpsi-mp2i/${entry.id}`,
      },
    ],
  };
});

const MEDIL_MATHS_PCSI_CHAPTERS: CourseChapter[] = MATHS_PCSI_LIBRARY_CHAPTERS.map((chapter, index) => ({
  id: `maths-pcsi-${chapter.id}`,
  number: index + 1,
  eyebrow: `Semestre ${chapter.semester} · Chapitre ${chapter.number}`,
  title: chapter.title,
  subtitle: chapter.subtitle,
  levels: ["PCSI"],
  subjects: ["Maths"],
  documents: [
    {
      kind: "course",
      label: "Cours Medil",
      url: `${MATHS_PCSI_COURSE_PATH}/${chapter.id}`,
    },
  ],
}));

const MEDIL_PHYSIQUE_CHIMIE_CHAPTERS: CourseChapter[] = PHYSIQUE_CHIMIE_MPSI_CHAPTERS.map(
  (chapter, index) => ({
    id: `physique-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Section ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["MPSI"],
    subjects: ["Physique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `${PHYSIQUE_CHIMIE_MPSI_COURSE.path}/${chapter.id}`,
      },
    ],
  }),
);

const MEDIL_PHYSIQUE_CHIMIE_PCSI_CHAPTERS: CourseChapter[] =
  PHYSIQUE_CHIMIE_PCSI_CHAPTERS.map((chapter, index) => ({
    id: `physique-pcsi-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · ${chapter.subject ?? "Physique"}`,
    title: chapter.title,
    subtitle: chapter.alternateNumber
      ? `Section ${chapter.number} · PSI ${chapter.alternateNumber}${chapter.option ? ` · option ${chapter.option}` : ""}`
      : `Section ${chapter.number}${chapter.option ? ` · option ${chapter.option}` : ` · ${chapter.themeTitle}`}`,
    levels: ["PCSI"],
    subjects: ["Physique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `${PHYSIQUE_CHIMIE_PCSI_COURSE.path}/${chapter.id}`,
      },
    ],
  }));

const MEDIL_PHYSIQUE_CHIMIE_MP2I_CHAPTERS: CourseChapter[] =
  PHYSIQUE_CHIMIE_MP2I_CHAPTERS.map((chapter, index) => ({
    id: `physique-mp2i-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · ${chapter.subject ?? "Physique"}`,
    title: chapter.title,
    subtitle: `Section ${chapter.number}${chapter.option ? ` · option ${chapter.option}` : ` · ${chapter.themeTitle}`}`,
    levels: ["MP2I"],
    subjects: ["Physique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `${PHYSIQUE_CHIMIE_MP2I_COURSE.path}/${chapter.id}`,
      },
    ],
  }));

const MEDIL_INFORMATIQUE_CHAPTERS: CourseChapter[] = INFORMATIQUE_MPSI_PCSI_CHAPTERS.map(
  (chapter, index) => ({
    id: `informatique-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Section ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["MPSI", "PCSI"],
    subjects: ["Informatique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `${INFORMATIQUE_MPSI_PCSI_COURSE.path}/${chapter.id}`,
      },
    ],
  }),
);

const MEDIL_INFORMATIQUE_MP2I_CHAPTERS: CourseChapter[] = INFORMATIQUE_MP2I_CHAPTERS.map(
  (chapter, index) => ({
    id: `informatique-mp2i-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Section ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["MP2I"],
    subjects: ["Informatique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `${INFORMATIQUE_MP2I_COURSE.path}/${chapter.id}`,
      },
    ],
  }),
);

export const COURSE_SOURCES: readonly CourseSource[] = [
  {
    id: "medil",
    name: "Medil",
    school: "Cours Medil",
    teacher: "Cours Medil & programmes officiels",
    mark: "M",
    tone: "lime",
    logo: null,
    levelLabel: "Sup → Spé",
    subjects: COURSE_SUBJECTS,
    levels: COURSE_LEVELS,
    description:
      "Les cours Medil de maths MPSI / MP2I et PCSI, de physique-chimie MPSI, MP2I et PCSI et d’informatique MPSI / PCSI et MP2I, avec les programmes officiels des filières scientifiques, du sup à la spé.",
    sourceUrl: PREPAS_PROGRAMMES_URL,
    sourceLabel: "prepas.org",
    attribution: {
      prefix: "Les textes sont publiés au Bulletin officiel par le",
      name: "ministère de l’Enseignement supérieur et de la Recherche",
      url: MINISTRY_PROGRAMMES_URL,
      suffix:
        ", puis rassemblés par prepas.org. Les cours de maths MPSI / MP2I et PCSI, de physique-chimie MPSI, MP2I et PCSI et d’informatique MPSI / PCSI et MP2I sont des rédactions Medil. Les versions en vigueur des programmes restent celles du ministère.",
      siteLabel: "education.gouv.fr",
    },
    status: "published",
    collections: [
      {
        id: "programmes-sup",
        title: "Programmes officiels · Sup",
        chapters: MEDIL_PROGRAMME_CHAPTERS.slice(0, 3),
      },
      {
        id: "programmes-spe",
        title: "Programmes officiels · Spé",
        chapters: MEDIL_PROGRAMME_CHAPTERS.slice(3),
      },
      {
        id: "maths-mpsi-mp2i",
        title: "Maths · programme commun MPSI / MP2I",
        href: "/cours/maths-mpsi-mp2i",
        chapters: MEDIL_MATHS_CHAPTERS,
      },
      {
        id: "maths-pcsi",
        title: "Maths · programme PCSI",
        href: "/cours/maths-pcsi",
        chapters: MEDIL_MATHS_PCSI_CHAPTERS,
      },
      {
        id: "physique-chimie-mpsi",
        title: "Physique-chimie · programme MPSI",
        href: "/cours/physique-chimie-mpsi",
        chapters: MEDIL_PHYSIQUE_CHIMIE_CHAPTERS,
      },
      {
        id: "physique-chimie-pcsi",
        title: "Physique-chimie · programme PCSI",
        href: "/cours/physique-chimie-pcsi",
        chapters: MEDIL_PHYSIQUE_CHIMIE_PCSI_CHAPTERS,
      },
      {
        id: "physique-chimie-mp2i",
        title: "Physique-chimie · programme MP2I",
        href: "/cours/physique-chimie-mp2i",
        chapters: MEDIL_PHYSIQUE_CHIMIE_MP2I_CHAPTERS,
      },
      {
        id: "informatique-mpsi-pcsi",
        title: "Informatique · tronc commun MPSI / PCSI",
        href: "/cours/informatique-mpsi-pcsi",
        chapters: MEDIL_INFORMATIQUE_CHAPTERS,
      },
      {
        id: "informatique-mp2i",
        title: "Informatique · programme MP2I",
        href: "/cours/informatique-mp2i",
        chapters: MEDIL_INFORMATIQUE_MP2I_CHAPTERS,
      },
    ],
  },
  {
    id: "louis-le-grand",
    name: "Louis-le-Grand",
    school: "Lycée Louis-le-Grand",
    teacher: "Alain Troesch",
    mark: "LLG",
    tone: "sky",
    logo: "/logos/louis-le-grand.png",
    levelLabel: "MP2I",
    subjects: ["Maths"],
    levels: ["MP2I"],
    description: "Le cours de mathématiques MP2I, découpé en cinq grandes parties.",
    sourceUrl: TROESCH_SOURCE_URL,
    sourceLabel: "alain.troesch.free.fr",
    attribution: {
      prefix: "Les cinq parties du cours MP2I sont rédigées et mises en ligne par",
      name: "Alain Troesch",
      url: TROESCH_SOURCE_URL,
      suffix:
        ", professeur de mathématiques au lycée Louis-le-Grand. Son site rassemble les polycopiés.",
      siteLabel: "alain.troesch.free.fr",
    },
    status: "published",
    collections: [
      {
        id: "mp2i",
        title: "Cours MP2I",
        href: "/cours/louis-le-grand",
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
    logo: "/logos/henri-iv.png",
    levelLabel: "MPSI / MP2I",
    subjects: ["Maths"],
    levels: ["MPSI", "MP2I"],
    description:
      "Les trente chapitres du cours de mathématiques commun MPSI / MP2I, chapitre par chapitre.",
    sourceUrl: bertaul.sourceUrl,
    sourceLabel: "christophebertault.fr",
    attribution: {
      prefix: "Les trente chapitres MPSI / MP2I sont rédigés et mis en ligne par",
      name: "Christophe Bertault",
      url: bertaul.sourceUrl,
      suffix:
        ", professeur de mathématiques au lycée Henri-IV. Tous ses polycopiés sont disponibles sur son site.",
      siteLabel: "christophebertault.fr",
    },
    status: "published",
    collections: [
      {
        id: "mpsi-mp2i",
        title: "Cours MPSI / MP2I",
        href: "/cours/henri-iv",
        chapters: bertaul.chapters,
      },
    ],
  },
];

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

export const COURSE_PUBLISHED_SOURCES = COURSE_SOURCES.filter(
  (source) => source.status === "published",
);

export function getCourseSource(id: CourseSourceId) {
  return COURSE_SOURCES.find((source) => source.id === id) ?? null;
}

/**
 * Chemin de la page de cours dédiée à une source.
 *
 * Le cours Medil de maths MPSI / MP2I vit sur sa propre page riche (`/cours/maths-mpsi-mp2i`) ;
 * les sources de professeurs (Louis-le-Grand, Henri-IV) ont leur propre page dédiée.
 */
export function getCourseSourceCoursePath(sourceId: CourseSourceId) {
  if (sourceId === "medil") return "/cours/maths-mpsi-mp2i";
  return `/cours/${sourceId}`;
}

/** Métadonnées de la page de cours unique d’une source de la bibliothèque. */
export function getCourseSourceMetadata(sourceId: CourseSourceId): Metadata {
  const source = getCourseSource(sourceId);
  if (!source) return {};

  const path = getCourseSourceCoursePath(sourceId);
  const isMedilMaths = sourceId === "medil";

  return buildMetadata({
    title: isMedilMaths
      ? "Maths MPSI / MP2I — programme commun"
      : `Cours de maths ${source.levelLabel} ${source.name}`,
    description: isMedilMaths
      ? "Vingt chapitres de mathématiques pour le programme commun MPSI / MP2I : socle, théorèmes, démonstrations, figures et méthodes."
      : source.description,
    path,
    type: "article",
  });
}

function chapterFilterItem(source: CourseSource, chapter: CourseChapter): CourseFilterItem {
  return {
    source: source.id,
    subjects: chapter.subjects ?? source.subjects,
    levels: chapter.levels ?? source.levels,
  };
}

/** Version compacte de chaque chapitre, envoyée au panneau de filtres. */
export function getCourseFilterItems(): CourseFilterItem[] {
  return COURSE_PUBLISHED_SOURCES.flatMap((source) =>
    source.collections.flatMap((collection) =>
      collection.chapters.map((chapter) => chapterFilterItem(source, chapter)),
    ),
  );
}

/** Marques des sources, envoyées au panneau de filtres avec les chapitres. */
export function getCourseFilterSources() {
  return COURSE_SOURCES.map((source) => ({
    id: source.id,
    name: source.name,
    logo: source.logo,
    mark: source.mark,
    tone: source.tone,
  }));
}

export type CourseCatalogEntry = {
  source: CourseSource;
  collections: CourseCollection[];
};

/**
 * Sélectionne une source. On conserve la matière et le niveau seulement s’ils
 * sont couverts par la source choisie ; cliquer sur la source active la retire.
 */
export function courseSourceHref(filters: CourseFilters, sourceId: CourseSourceId) {
  const source = getCourseSource(sourceId);
  if (!source) return courseFilterHref(filters);

  if (filters.sources.includes(sourceId)) {
    return courseFilterHref({
      ...filters,
      sources: filters.sources.filter((id) => id !== sourceId),
    });
  }

  return courseFilterHref({
    sources: [sourceId],
    subjects: filters.subjects.filter((subject) => source.subjects.includes(subject)),
    levels: filters.levels.filter((level) => source.levels.includes(level)),
  });
}

/** Sources publiées qui répondent aux filtres, avec leurs chapitres filtrés. */
export function getCourseCatalogs(filters: CourseFilters): CourseCatalogEntry[] {
  const catalogs: CourseCatalogEntry[] = [];

  for (const source of COURSE_PUBLISHED_SOURCES) {
    if (filters.sources.length > 0 && !filters.sources.includes(source.id)) continue;

    const collections = source.collections
      .map((collection) => ({
        ...collection,
        chapters: collection.chapters.filter((chapter) =>
          matchesCourseFilterItem(chapterFilterItem(source, chapter), filters),
        ),
      }))
      .filter((collection) => collection.chapters.length > 0);

    if (collections.length > 0) catalogs.push({ source, collections });
  }

  return catalogs;
}

export function countFilteredChapters(filters: CourseFilters) {
  return getCourseCatalogs(filters).reduce(
    (total, entry) =>
      total +
      entry.collections.reduce((sum, collection) => sum + collection.chapters.length, 0),
    0,
  );
}

/** Comptes par source, matière et niveau, calculés sans la facette comptée. */
export function courseFacetCounts(filters: CourseFilters) {
  return computeCourseFacetCounts(getCourseFilterItems(), filters);
}
