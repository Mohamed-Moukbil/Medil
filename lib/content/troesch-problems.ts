import troeschData from "./troesch-problems.json";
import {
  PROBLEM_THEMES,
  matchesProblemFilterItem,
  toProblemDuration,
  type ProblemDifficulty,
  type ProblemFilters,
  type ProblemFilterItem,
  type ProblemTheme,
} from "./problem-filter-state";

/**
 * Sélection de problèmes d’Alain Troesch (MPSI / MP2I, Louis-Le-Grand).
 *
 * Les 91 entrées correspondent aux PDF réellement accessibles de la page
 * source. Les liens morts (prob030 et prob053) sont signalés à part et ne sont
 * pas transformés en fiches. Le doublon de prob084 dans le sommaire source
 * n’est compté qu’une fois, avec le premier titre de la liste.
 *
 * Aucune donnée n’est inventée : titre, thème, durée, difficulté, source,
 * nombre de pages et taille sont ceux relevés dans la page et les PDF.
 */
export type TroeschProblem = {
  id: string;
  number: number;
  title: string;
  /** Titre imprimé dans l’en-tête du PDF quand il diffère du sommaire. */
  pdfTitle: string;
  theme: ProblemTheme;
  /** Valeur brute du PDF (prob067 contient la coquille « 1h30h »). */
  duration: string;
  difficulty: ProblemDifficulty;
  source: string | null;
  pages: number;
  bytes: number;
  pdfFile: string;
  pdfUrl: string;
  hasCorrection: boolean;
};

export const TROESCH_PROBLEMS: readonly TroeschProblem[] =
  troeschData as unknown as TroeschProblem[];

export const TROESCH_PROBLEM_COUNT = TROESCH_PROBLEMS.length;

export const TROESCH_SOURCE_PAGE_URL = "http://alain.troesch.free.fr/problemesMPSI.html";

/** Entrées du sommaire dont le PDF renvoie une 404 et qui sont donc omises. */
export const TROESCH_OMITTED_PROBLEMS = [
  {
    id: "prob030",
    number: 30,
    title: "Dénombrement de représentations irréductibles d’un groupe fini",
    theme: "Algèbre linéaire, matrices",
  },
  {
    id: "prob053",
    number: 53,
    title: "Théorème de Burnside",
    theme: "Structures algébriques",
  },
] as const;

export function getTroeschProblem(id: string) {
  return TROESCH_PROBLEMS.find((problem) => problem.id === id) ?? null;
}

export function toProblemFilterItem(problem: TroeschProblem): ProblemFilterItem {
  return {
    theme: problem.theme,
    duration: toProblemDuration(problem.duration),
    difficulty: problem.difficulty,
  };
}

export function getProblemFilterItems(): ProblemFilterItem[] {
  return TROESCH_PROBLEMS.map(toProblemFilterItem);
}

export function getFilteredProblems(filters: ProblemFilters): TroeschProblem[] {
  return TROESCH_PROBLEMS.filter((problem) =>
    matchesProblemFilterItem(toProblemFilterItem(problem), filters),
  );
}

export type ProblemThemeGroup = {
  theme: ProblemTheme;
  problems: TroeschProblem[];
};

/** Regroupe les problèmes par thème dans l’ordre du sommaire source. */
export function groupProblemsByTheme(
  problems: readonly TroeschProblem[],
): ProblemThemeGroup[] {
  return PROBLEM_THEMES.map((theme) => ({
    theme,
    problems: problems.filter((problem) => problem.theme === theme),
  })).filter((group) => group.problems.length > 0);
}

export function formatProblemDuration(duration: string) {
  return toProblemDuration(duration);
}

export function formatProblemSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
  }
  return `${(bytes / (1024 * 1024)).toLocaleString("fr-FR", {
    maximumFractionDigits: 1,
  })} Mo`;
}
