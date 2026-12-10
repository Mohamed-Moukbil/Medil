import bertaulData from "./bertault-courses.json";
import {
  MATHS_LIBRARY_CHAPTERS,
  type MathsLibraryChapter,
} from "./maths-commun-library";

/**
 * Fiches d’exercices d’Henri-IV.
 *
 * Christophe Bertault met en ligne, pour chaque chapitre de son cours MPSI, une
 * fiche d’exercices et une fiche d’indications. On ne recopie pas les énoncés :
 * on rattache chaque fiche aux chapitres du cours Medil de maths MPSI / MP2I
 * qu’elle traite, pour l’afficher à la fin de ces chapitres et sur /exercices.
 *
 * Les chapitres de deuxième année (topologie, séries, fonctions de deux
 * variables…) restent hors du périmètre tant qu’ils ne correspondent à aucun
 * chapitre Medil du programme commun.
 */

type BertaulDocument = {
  kind: string;
  label: string;
  url: string;
  pages?: number | null;
};

type BertaulChapter = {
  id: string;
  number: number | null;
  title: string;
  documents: BertaulDocument[];
};

type BertaulData = {
  sourceUrl: string;
  chapters: BertaulChapter[];
};

const bertaul = bertaulData as unknown as BertaulData;

const MATHS_CHAPTERS_BY_ID = new Map(
  MATHS_LIBRARY_CHAPTERS.map((chapter) => [chapter.id, chapter]),
);

/**
 * Chapitre Bertault → chapitres du cours Medil de maths MPSI / MP2I traités.
 *
 * Les identifiants Medil sont ceux de `maths-commun-library.ts`.
 */
const HENRI_IV_CHAPTER_MAP: Record<string, readonly string[]> = {
  "rudiments-de-logique-et-vocabulaire-ensembliste": ["raisonnement-vocabulaire-ensembliste"],
  "calculs-algebriques-dans-r": ["calcul-algebrique-trigonometrie"],
  "relations-binaires-et-applications": ["raisonnement-vocabulaire-ensembliste"],
  denombrement: ["denombrement"],
  "rappels-et-complements-sur-les-fonctions-reelles": [
    "fonctions-limites-continuite-derivabilite-convexite",
  ],
  "suites-reelles": ["nombres-reels-suites"],
  "nombres-complexes": ["nombres-complexes"],
  "techniques-elementaires-de-calcul-integral": ["calcul-differentiel-integral"],
  "matrices-et-systemes-lineaires": ["calcul-matriciel-systemes-lineaires"],
  "arithmetique-des-entiers": ["arithmetique-entiers-relatifs"],
  "groupes-et-anneaux": ["structures-algebriques-usuelles"],
  "polynomes-et-racines": ["polynomes-fractions-rationnelles"],
  "espaces-vectoriels": ["espaces-vectoriels-applications-lineaires"],
  "limites-et-continuite": ["fonctions-limites-continuite-derivabilite-convexite"],
  "derivabilite-et-convexite": ["fonctions-limites-continuite-derivabilite-convexite"],
  "analyse-asymptotique-de-niveau-1": ["analyse-asymptotique"],
  "arithmetique-des-polynomes-et-fractions-rationnelles": ["polynomes-fractions-rationnelles"],
  "applications-lineaires": ["espaces-vectoriels-applications-lineaires"],
  "probabilites-sur-un-univers-fini": ["probabilites-univers-fini"],
  "integration-sur-un-segment": ["integration"],
  "analyse-asymptotique-de-niveau-2": ["analyse-asymptotique"],
  "equations-differentielles-lineaires": ["calcul-differentiel-integral"],
  "representation-matricielle-des-applications-lineaires": ["matrices-applications-lineaires"],
  determinants: ["groupe-symetrique-determinants"],
  "espaces-prehilbertiens-reels": ["espaces-prehilbertiens-reels"],
  "complements-probabilistes": ["probabilites-univers-fini"],
  "fonctions-de-deux-variables": ["fonctions-deux-variables"],
};

export type HenriIvExerciseSheet = {
  id: string;
  number: number;
  title: string;
  /** Fiche d’exercices officielle (PDF). */
  exerciseUrl: string;
  /** Fiche d’indications officielle (PDF). */
  indicationsUrl: string;
  /** Chapitres Medil de maths MPSI / MP2I traités par la fiche. */
  chapterIds: string[];
  /** Semestre Medil des chapitres traités (1 ou 2). */
  semester: 1 | 2;
};

function exerciseUrl(courseUrl: string) {
  return courseUrl.replace("/Cours%20-%20", "/Exercices%20-%20");
}

function indicationsUrl(courseUrl: string) {
  return courseUrl.replace("/Cours%20-%20", "/Exercices%20indications%20-%20");
}

export const HENRI_IV_EXERCISE_SHEETS: readonly HenriIvExerciseSheet[] = bertaul.chapters
  .flatMap((chapter): HenriIvExerciseSheet[] => {
    const chapterIds = HENRI_IV_CHAPTER_MAP[chapter.id];
    const course = chapter.documents.find((document) => document.kind === "course");

    if (!chapterIds || chapterIds.length === 0 || !course || chapter.number === null) {
      return [];
    }

    const medilChapters = chapterIds.flatMap((id) => {
      const medilChapter = MATHS_CHAPTERS_BY_ID.get(id);
      return medilChapter ? [medilChapter] : [];
    });
    if (medilChapters.length === 0) return [];

    return [
      {
        id: chapter.id,
        number: chapter.number,
        title: chapter.title,
        exerciseUrl: exerciseUrl(course.url),
        indicationsUrl: indicationsUrl(course.url),
        chapterIds: [...chapterIds],
        semester: medilChapters[0].semester,
      },
    ];
  })
  .sort((a, b) => {
    const chapterOrder = (sheet: HenriIvExerciseSheet) =>
      Math.min(
        ...sheet.chapterIds.map(
          (id) => MATHS_CHAPTERS_BY_ID.get(id)?.number ?? Number.MAX_SAFE_INTEGER,
        ),
      );

    return chapterOrder(a) - chapterOrder(b) || a.number - b.number;
  });

export const HENRI_IV_SOURCE_URL = bertaul.sourceUrl;

/** Chapitres Medil de maths traités par une fiche Henri-IV. */
export function getHenriIvSheetChapters(
  sheet: HenriIvExerciseSheet,
): MathsLibraryChapter[] {
  return sheet.chapterIds.flatMap((id) => {
    const chapter = MATHS_CHAPTERS_BY_ID.get(id);
    return chapter ? [chapter] : [];
  });
}

/** Fiches Henri-IV qui traitent un chapitre Medil donné. */
export function getHenriIvSheetsForChapter(chapterId: string) {
  return HENRI_IV_EXERCISE_SHEETS.filter((sheet) => sheet.chapterIds.includes(chapterId));
}

/** Fiches Henri-IV groupées par semestre Medil. */
export function getHenriIvSheetsBySemester() {
  return ([1, 2] as const).map((semester) => ({
    semester,
    sheets: HENRI_IV_EXERCISE_SHEETS.filter((sheet) => sheet.semester === semester),
  }));
}
