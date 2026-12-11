import {
  HENRI_IV_EXERCISE_SHEETS,
  type HenriIvExerciseSheet,
} from "./henri-iv-exercises";
import {
  matchesExerciseFilterItem,
  type ExerciseFilterItem,
  type ExerciseFilters,
  type ExerciseLevel,
  type ExerciseSubject,
} from "./exercise-filter-state";

/**
 * Bibliothèque unifiée des exercices.
 *
 * Une entrée relie un exercice (ici une fiche Henri-IV) à sa source, sa matière
 * et sa filière. C’est cette entrée que filtrent le panneau et les compteurs :
 * une fiche de maths MPSI / MP2I n’apparaît que si le cours correspondant est
 * sélectionné.
 */

const HENRI_IV_SUBJECTS: readonly ExerciseSubject[] = ["Maths"];
const HENRI_IV_LEVELS: readonly ExerciseLevel[] = ["MPSI", "MP2I"];

export type ExerciseLibraryEntry = ExerciseFilterItem & {
  id: string;
  sheet: HenriIvExerciseSheet;
};

export const HENRI_IV_LIBRARY_ENTRIES: readonly ExerciseLibraryEntry[] =
  HENRI_IV_EXERCISE_SHEETS.map((sheet) => ({
    id: `henri-iv:${sheet.id}`,
    source: "henri-iv",
    subjects: HENRI_IV_SUBJECTS,
    levels: HENRI_IV_LEVELS,
    chapters: sheet.chapterIds,
    sheet,
  }));

/** Toutes les entrées filtrables de la bibliothèque. */
export function getExerciseFilterItems(): ExerciseFilterItem[] {
  return HENRI_IV_LIBRARY_ENTRIES.map(({ source, subjects, levels, chapters }) => ({
    source,
    subjects,
    levels,
    chapters,
  }));
}

/** Fiches Henri-IV qui passent les filtres source / matière / filière. */
export function getFilteredHenriIvSheets(filters: ExerciseFilters): HenriIvExerciseSheet[] {
  return HENRI_IV_LIBRARY_ENTRIES.filter((entry) =>
    matchesExerciseFilterItem(entry, filters),
  ).map((entry) => entry.sheet);
}

/** Vrai quand l’utilisateur ne regarde que la source Medil, encore vide. */
export function isMedilOnly(filters: ExerciseFilters) {
  return filters.sources.length > 0 && filters.sources.every((source) => source === "medil");
}
