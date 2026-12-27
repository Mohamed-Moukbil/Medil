import { INFORMATIQUE_MP2I_CHAPTERS, INFORMATIQUE_MP2I_COURSE } from "./informatique-mp2i";
import { INFORMATIQUE_MPSI_PCSI_CHAPTERS, INFORMATIQUE_MPSI_PCSI_COURSE } from "./informatique-mpsi-pcsi";
import { INFORMATIQUE_MP_CHAPTERS } from "./informatique-mp";
import { INFORMATIQUE_PSI_CHAPTERS } from "./informatique-psi";
import { INFORMATIQUE_MPI_CHAPTERS } from "./informatique-mpi";
import { INFORMATIQUE_PC_CHAPTERS } from "./informatique-pc";
import { MATHS_LIBRARY_CHAPTERS } from "./maths-commun-library";
import { MATHS_MP_COURSE_PATH, MATHS_MP_LIBRARY_CHAPTERS } from "./maths-mp-library";
import { MATHS_PCSI_COURSE_PATH, MATHS_PCSI_LIBRARY_CHAPTERS } from "./maths-pcsi-library";
import { MATHS_PSI_COURSE_PATH, MATHS_PSI_LIBRARY_CHAPTERS } from "./maths-psi-library";
import { MATHS_MPI_COURSE_PATH, MATHS_MPI_LIBRARY_CHAPTERS } from "./maths-mpi-library";
import { MATHS_PC_COURSE_PATH, MATHS_PC_LIBRARY_CHAPTERS } from "./maths-pc-library";
import { PHYSIQUE_MP_CHAPTERS } from "./physique-mp";
import { PHYSIQUE_PSI_CHAPTERS } from "./physique-psi";
import { PHYSIQUE_MPI_CHAPTERS } from "./physique-mpi";
import { PHYSIQUE_PC_CHAPTERS } from "./physique-pc";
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
 * La page rassemble les cours Medil et les programmes officiels de toutes les
 * filières scientifiques, du sup à la spé. Les polycopiés de Louis-le-Grand et
 * d’Henri-IV sont référencés dans la bibliothèque de ressources.
 *
 * Les PDF officiels restent hébergés par prepas.org : on ne conserve ici que
 * les sommaires, les liens et les métadonnées utiles à l’affichage.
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

const MINISTRY_PROGRAMMES_URL = "https://www.education.gouv.fr/pid285/bulletin_officiel.html?pid_bo=40147";
const PREPAS_PROGRAMMES_URL = "https://prepas.org/ups.php?rubrique=53";

const programmeUrl = (documentId: number) => `https://prepas.org/ups.php?document=${documentId}`;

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

const MEDIL_MATHS_MP_CHAPTERS: CourseChapter[] = MATHS_MP_LIBRARY_CHAPTERS.map((chapter, index) => ({
  id: `maths-mp-${chapter.id}`,
  number: index + 1,
  eyebrow: `Semestre ${chapter.semester} · Chapitre ${chapter.number}`,
  title: chapter.title,
  subtitle: chapter.subtitle,
  levels: ["MP"],
  subjects: ["Maths"],
  documents: [
    {
      kind: "course",
      label: "Cours Medil",
      url: `${MATHS_MP_COURSE_PATH}/${chapter.id}`,
    },
  ],
}));

const MEDIL_MATHS_PSI_CHAPTERS: CourseChapter[] = MATHS_PSI_LIBRARY_CHAPTERS.map((chapter, index) => ({
  id: `maths-psi-${chapter.id}`,
  number: index + 1,
  eyebrow: `Semestre ${chapter.semester} · Chapitre ${chapter.number}`,
  title: chapter.title,
  subtitle: chapter.subtitle,
  levels: ["PSI"],
  subjects: ["Maths"],
  documents: [
    {
      kind: "course",
      label: "Cours Medil",
      url: `${MATHS_PSI_COURSE_PATH}/${chapter.id}`,
    },
  ],
}));

const MEDIL_MATHS_MPI_CHAPTERS: CourseChapter[] = MATHS_MPI_LIBRARY_CHAPTERS.map((chapter, index) => ({
  id: `maths-mpi-${chapter.id}`,
  number: index + 1,
  eyebrow: `Semestre ${chapter.semester} · Chapitre ${chapter.number}`,
  title: chapter.title,
  subtitle: chapter.subtitle,
  levels: ["MPI"],
  subjects: ["Maths"],
  documents: [
    {
      kind: "course",
      label: "Cours Medil",
      url: `${MATHS_MPI_COURSE_PATH}/${chapter.id}`,
    },
  ],
}));

const MEDIL_MATHS_PC_CHAPTERS: CourseChapter[] = MATHS_PC_LIBRARY_CHAPTERS.map((chapter, index) => ({
  id: `maths-pc-${chapter.id}`,
  number: index + 1,
  eyebrow: `Semestre ${chapter.semester} · Chapitre ${chapter.number}`,
  title: chapter.title,
  subtitle: chapter.subtitle,
  levels: ["PC"],
  subjects: ["Maths"],
  documents: [
    {
      kind: "course",
      label: "Cours Medil",
      url: `${MATHS_PC_COURSE_PATH}/${chapter.id}`,
    },
  ],
}));

const MEDIL_PHYSIQUE_MP_CHAPTERS: CourseChapter[] = PHYSIQUE_MP_CHAPTERS.map(
  (chapter, index) => ({
    id: `physique-mp-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Chapitre ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["MP"],
    subjects: ["Physique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `/cours/physique-mp/${chapter.id}`,
      },
    ],
  }),
);

const MEDIL_PHYSIQUE_PSI_CHAPTERS: CourseChapter[] = PHYSIQUE_PSI_CHAPTERS.map(
  (chapter, index) => ({
    id: `physique-psi-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Chapitre ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["PSI"],
    subjects: ["Physique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `/cours/physique-psi/${chapter.id}`,
      },
    ],
  }),
);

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

const MEDIL_PHYSIQUE_MPI_CHAPTERS: CourseChapter[] = PHYSIQUE_MPI_CHAPTERS.map(
  (chapter, index) => ({
    id: `physique-mpi-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Chapitre ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["MPI"],
    subjects: ["Physique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `/cours/physique-mpi/${chapter.id}`,
      },
    ],
  }),
);

const MEDIL_PHYSIQUE_PC_CHAPTERS: CourseChapter[] = PHYSIQUE_PC_CHAPTERS.map(
  (chapter, index) => ({
    id: `physique-pc-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Chapitre ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["PC"],
    subjects: ["Physique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `/cours/physique-pc/${chapter.id}`,
      },
    ],
  }),
);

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

const MEDIL_INFORMATIQUE_MP_CHAPTERS: CourseChapter[] = INFORMATIQUE_MP_CHAPTERS.map(
  (chapter, index) => ({
    id: `informatique-mp-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Chapitre ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["MP"],
    subjects: ["Informatique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `/cours/informatique-mp/${chapter.id}`,
      },
    ],
  }),
);

const MEDIL_INFORMATIQUE_PSI_CHAPTERS: CourseChapter[] = INFORMATIQUE_PSI_CHAPTERS.map(
  (chapter, index) => ({
    id: `informatique-psi-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Chapitre ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["PSI"],
    subjects: ["Informatique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `/cours/informatique-psi/${chapter.id}`,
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

const MEDIL_INFORMATIQUE_MPI_CHAPTERS: CourseChapter[] = INFORMATIQUE_MPI_CHAPTERS.map(
  (chapter, index) => ({
    id: `informatique-mpi-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Chapitre ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["MPI"],
    subjects: ["Informatique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `/cours/informatique-mpi/${chapter.id}`,
      },
    ],
  }),
);

const MEDIL_INFORMATIQUE_PC_CHAPTERS: CourseChapter[] = INFORMATIQUE_PC_CHAPTERS.map(
  (chapter, index) => ({
    id: `informatique-pc-${chapter.id}`,
    number: index + 1,
    eyebrow: `Semestre ${chapter.semester} · Thème ${chapter.theme}`,
    title: chapter.title,
    subtitle: `Chapitre ${chapter.number} · ${chapter.themeTitle}`,
    levels: ["PC"],
    subjects: ["Informatique"],
    documents: [
      {
        kind: "course",
        label: "Cours Medil",
        url: `/cours/informatique-pc/${chapter.id}`,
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
    logo: "/brand/medil-bimi.svg",
    levelLabel: "Sup → Spé",
    subjects: COURSE_SUBJECTS,
    levels: COURSE_LEVELS,
    description:
      "Les cours Medil de maths MPSI / MP2I, PCSI, MP, PSI, MPI et PC, de physique-chimie MPSI, PCSI et MP2I, de physique MP, PSI, MPI et PC et d’informatique MPSI / PCSI, MP2I, MP, PSI, MPI et PC, avec les programmes officiels des filières scientifiques, du sup à la spé.",
    sourceUrl: PREPAS_PROGRAMMES_URL,
    sourceLabel: "prepas.org",
    attribution: {
      prefix: "Les textes sont publiés au Bulletin officiel par le",
      name: "ministère de l’Enseignement supérieur et de la Recherche",
      url: MINISTRY_PROGRAMMES_URL,
      suffix:
        ", puis rassemblés par prepas.org. Les cours de maths MPSI / MP2I, PCSI, MP, PSI, MPI et PC, de physique-chimie MPSI, MP2I et PCSI, de physique MP, PSI, MPI et PC et d’informatique MPSI / PCSI, MP2I, MP, PSI, MPI et PC sont des rédactions Medil. Les versions en vigueur des programmes restent celles du ministère.",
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
        id: "maths-mp",
        title: "Maths · programme MP",
        href: "/cours/maths-mp",
        chapters: MEDIL_MATHS_MP_CHAPTERS,
      },
      {
        id: "maths-psi",
        title: "Maths · programme PSI",
        href: "/cours/maths-psi",
        chapters: MEDIL_MATHS_PSI_CHAPTERS,
      },
      {
        id: "maths-mpi",
        title: "Maths · programme MPI",
        href: "/cours/maths-mpi",
        chapters: MEDIL_MATHS_MPI_CHAPTERS,
      },
      {
        id: "maths-pc",
        title: "Maths · programme PC",
        href: "/cours/maths-pc",
        chapters: MEDIL_MATHS_PC_CHAPTERS,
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
        id: "physique-mp",
        title: "Physique · programme MP",
        href: "/cours/physique-mp",
        chapters: MEDIL_PHYSIQUE_MP_CHAPTERS,
      },
      {
        id: "physique-psi",
        title: "Physique · programme PSI",
        href: "/cours/physique-psi",
        chapters: MEDIL_PHYSIQUE_PSI_CHAPTERS,
      },
      {
        id: "physique-mpi",
        title: "Physique · programme MPI",
        href: "/cours/physique-mpi",
        chapters: MEDIL_PHYSIQUE_MPI_CHAPTERS,
      },
      {
        id: "physique-pc",
        title: "Physique · programme PC",
        href: "/cours/physique-pc",
        chapters: MEDIL_PHYSIQUE_PC_CHAPTERS,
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
      {
        id: "informatique-mp",
        title: "Informatique · programme MP",
        href: "/cours/informatique-mp",
        chapters: MEDIL_INFORMATIQUE_MP_CHAPTERS,
      },
      {
        id: "informatique-psi",
        title: "Informatique · programme PSI",
        href: "/cours/informatique-psi",
        chapters: MEDIL_INFORMATIQUE_PSI_CHAPTERS,
      },
      {
        id: "informatique-mpi",
        title: "Informatique · programme MPI",
        href: "/cours/informatique-mpi",
        chapters: MEDIL_INFORMATIQUE_MPI_CHAPTERS,
      },
      {
        id: "informatique-pc",
        title: "Informatique · programme PC",
        href: "/cours/informatique-pc",
        chapters: MEDIL_INFORMATIQUE_PC_CHAPTERS,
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
 * Le cours Medil de maths MPSI / MP2I vit sur sa propre page riche (`/cours/maths-mpsi-mp2i`).
 */
export function getCourseSourceCoursePath(sourceId: CourseSourceId) {
  if (sourceId === "medil") return "/cours/maths-mpsi-mp2i";
  return `/cours/${sourceId}`;
}

function chapterFilterItem(
  source: CourseSource,
  collection: CourseCollection,
  chapter: CourseChapter,
): CourseFilterItem {
  return {
    source: source.id,
    subjects: chapter.subjects ?? source.subjects,
    levels: chapter.levels ?? source.levels,
    search: [
      source.name,
      source.school,
      collection.title,
      chapter.title,
      chapter.subtitle ?? "",
      chapter.eyebrow,
      ...chapter.documents.map((document) => document.label),
    ]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""),
  };
}

/** Version compacte de chaque chapitre, envoyée au panneau de filtres. */
export function getCourseFilterItems(): CourseFilterItem[] {
  return COURSE_PUBLISHED_SOURCES.flatMap((source) =>
    source.collections.flatMap((collection) =>
      collection.chapters.map((chapter) => chapterFilterItem(source, collection, chapter)),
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
    q: filters.q,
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
          matchesCourseFilterItem(chapterFilterItem(source, collection, chapter), filters),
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

/* -------------------------------------------------------------------------- */
/* Sauvegarde des pages de cours statiques                                    */
/* -------------------------------------------------------------------------- */

/**
 * Les pages de cours statiques (`/cours/<parcours>[/<chapitre>]`) ne viennent
 * pas de la base éditoriale. Leur identifiant de sauvegarde est préfixé pour
 * ne jamais entrer en collision avec les identifiants des cours stockés.
 */
export const LIBRARY_COURSE_ID_PREFIX = "library:";

export function normalizeLibraryCoursePath(path: string) {
  const trimmed = path.trim();
  const withoutQuery = trimmed.split(/[?#]/, 1)[0] ?? "";
  const rooted = withoutQuery.startsWith("/") ? withoutQuery : `/${withoutQuery}`;
  return rooted.length > 1 ? rooted.replace(/\/+$/, "") : rooted;
}

export function libraryCourseId(path: string) {
  return `${LIBRARY_COURSE_ID_PREFIX}${normalizeLibraryCoursePath(path)}`;
}

export function isLibraryCourseId(value: string) {
  return value.startsWith(LIBRARY_COURSE_ID_PREFIX);
}

export function libraryCoursePathFromId(value: string) {
  if (!isLibraryCourseId(value)) return null;
  const path = value.slice(LIBRARY_COURSE_ID_PREFIX.length).trim();
  return path ? normalizeLibraryCoursePath(path) : null;
}

export type LibraryCourse = {
  id: string;
  href: string;
  kind: "collection" | "chapter";
  title: string;
  /** Source ou parcours parent, affiché en contexte sur la carte. */
  context: string;
  description: string;
  sourceId: CourseSourceId;
  sourceName: string;
  sourceSchool: string;
  mark: string;
  tone: CourseSource["tone"];
  logo: string | null;
  subjects: readonly CourseSubject[];
  levels: readonly CourseLevel[];
  eyebrow: string | null;
  chaptersCount: number | null;
};

function uniqueValues<T>(values: readonly T[]) {
  return [...new Set(values)];
}

function libraryCourseFromCollection(
  source: CourseSource,
  collection: CourseCollection,
): LibraryCourse {
  const href = normalizeLibraryCoursePath(collection.href ?? "");
  const subjects = uniqueValues(
    collection.chapters.flatMap((chapter) => chapter.subjects ?? source.subjects),
  );
  const levels = uniqueValues(
    collection.chapters.flatMap((chapter) => chapter.levels ?? source.levels),
  );

  return {
    id: libraryCourseId(href),
    href,
    kind: "collection",
    title: collection.title,
    context: source.name,
    description: source.description,
    sourceId: source.id,
    sourceName: source.name,
    sourceSchool: source.school,
    mark: source.mark,
    tone: source.tone,
    logo: source.logo,
    subjects,
    levels,
    eyebrow: `${collection.chapters.length} chapitre${collection.chapters.length === 1 ? "" : "s"}`,
    chaptersCount: collection.chapters.length,
  };
}

function libraryCourseFromChapter(
  source: CourseSource,
  collection: CourseCollection,
  chapter: CourseChapter,
  href: string,
): LibraryCourse {
  const subjects = chapter.subjects ?? source.subjects;
  const levels = chapter.levels ?? source.levels;

  return {
    id: libraryCourseId(href),
    href,
    kind: "chapter",
    title: chapter.title,
    context: collection.title,
    description: chapter.subtitle ?? chapter.eyebrow,
    sourceId: source.id,
    sourceName: source.name,
    sourceSchool: source.school,
    mark: source.mark,
    tone: source.tone,
    logo: source.logo,
    subjects,
    levels,
    eyebrow: chapter.eyebrow,
    chaptersCount: null,
  };
}

const LIBRARY_COURSES_BY_PATH = (() => {
  const index = new Map<string, LibraryCourse>();

  for (const source of COURSE_SOURCES) {
    for (const collection of source.collections) {
      if (collection.href) {
        const entry = libraryCourseFromCollection(source, collection);
        index.set(entry.href, entry);
      }

      for (const chapter of collection.chapters) {
        const courseDocument = chapter.documents.find((document) => document.kind === "course");
        if (!courseDocument) continue;
        const href = normalizeLibraryCoursePath(courseDocument.url);
        const entry = libraryCourseFromChapter(source, collection, chapter, href);
        index.set(href, entry);
      }
    }
  }

  return index;
})();

/** Retrouve un cours ou chapitre statique depuis son identifiant ou son chemin. */
export function getLibraryCourse(reference: string): LibraryCourse | null {
  const trimmed = reference.trim();
  const path = isLibraryCourseId(trimmed)
    ? libraryCoursePathFromId(trimmed)
    : normalizeLibraryCoursePath(trimmed);
  if (!path) return null;
  return LIBRARY_COURSES_BY_PATH.get(path) ?? null;
}

/** Toutes les pages de cours statiques sauvegardables (parcours et chapitres). */
export function getLibraryCourses(): LibraryCourse[] {
  return [...LIBRARY_COURSES_BY_PATH.values()];
}
