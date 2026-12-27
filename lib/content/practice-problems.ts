import { TROESCH_PROBLEMS, TROESCH_SOURCE_PAGE_URL, toProblemFilterItem } from "./troesch-problems";
import {
  matchesProblemCatalogItem,
  toProblemCatalogFilterItem,
  type ProblemCatalogFilterItem,
  type ProblemCatalogFilters,
} from "./problem-catalog-filter";
import type { CourseLevel } from "./course-filter-state";
import type { Subject } from "./taxonomy";
import { MEDIL_PROBLEMS } from "./practice-problems-medil";
import { SOURCE_PROBLEMS } from "./practice-problems-sources";
import type { PracticeDifficulty, PracticeProblem } from "./practice-types";

const TROESCH_THEME_CHAPTERS: Record<string, readonly string[]> = {
  "Logique et langage ensembliste": ["raisonnement-vocabulaire-ensembliste"],
  Arithmétique: ["arithmetique-entiers-relatifs"],
  "Nombres complexes et trigonométrie": ["nombres-complexes", "calcul-algebrique-trigonometrie"],
  "Algèbre linéaire, matrices": [
    "calcul-matriciel-systemes-lineaires",
    "espaces-vectoriels-applications-lineaires",
    "matrices-applications-lineaires",
  ],
  Polynômes: ["polynomes-fractions-rationnelles"],
  "Manipulations de réels": ["nombres-reels-suites", "analyse-asymptotique"],
  "Structures algébriques": ["structures-algebriques-usuelles"],
  "Analyse réelle (continuité, dérivabilité)": [
    "fonctions-limites-continuite-derivabilite-convexite",
  ],
  "Études asymptotiques, DL": ["analyse-asymptotique"],
  Intégration: ["integration"],
  "Suites et séries": ["nombres-reels-suites", "procedes-sommatoires-discrets"],
  Combinatoire: ["denombrement", "procedes-sommatoires-discrets"],
  Probabilités: ["probabilites-univers-fini"],
};

function parseTroeschDifficulty(value: string): PracticeDifficulty {
  const numeric = Number.parseInt(value.replace(/\/5.*$/, ""), 10);
  if (numeric <= 1) return 1;
  if (numeric >= 5) return 5;
  if (numeric === 2 || numeric === 3 || numeric === 4) return numeric;
  return 3;
}

const TROESCH_PRACTICE_PROBLEMS: readonly PracticeProblem[] = TROESCH_PROBLEMS.map((problem) => ({
  id: problem.id,
  title: problem.title,
  subject: "Maths",
  levels: ["MPSI", "MP2I"],
  chapters: TROESCH_THEME_CHAPTERS[problem.theme] ?? ["raisonnement-vocabulaire-ensembliste"],
  source: "troesch",
  origin: "Alain Troesch · Louis-le-Grand",
  theme: problem.theme,
  difficulty: parseTroeschDifficulty(problem.difficulty),
  duration: problem.duration === "1h30h" ? "1h30" : problem.duration,
  pages: problem.pages,
  bytes: problem.bytes,
  teaser: `Problème n° ${problem.number} de la sélection d’Alain Troesch (${problem.theme}), énoncé et corrigé en PDF.`,
  url: TROESCH_SOURCE_PAGE_URL,
  pdfUrl: problem.pdfUrl,
  pdfFile: problem.pdfFile,
  solution: [],
  hasCorrection: problem.hasCorrection,
  kind: "pdf",
  tags: [problem.theme, "MPSI / MP2I"],
  verified: true,
}));

export const PRACTICE_PROBLEMS: readonly PracticeProblem[] = [
  ...MEDIL_PROBLEMS,
  ...SOURCE_PROBLEMS,
  ...TROESCH_PRACTICE_PROBLEMS,
];

const PROBLEMS_BY_ID = new Map(PRACTICE_PROBLEMS.map((problem) => [problem.id, problem]));

export const PRACTICE_PROBLEM_COUNT = PRACTICE_PROBLEMS.length;

export function getPracticeProblem(id: string): PracticeProblem | null {
  return PROBLEMS_BY_ID.get(id) ?? null;
}

export function toPracticeProblemFilterItem(problem: PracticeProblem): ProblemCatalogFilterItem {
  return toProblemCatalogFilterItem({
    id: problem.id,
    title: problem.title,
    source: problem.source,
    subjects: [problem.subject],
    levels: problem.levels,
    difficulty: problem.difficulty,
    themes: [problem.theme],
    search: [problem.teaser, problem.origin ?? "", ...(problem.tags ?? [])].join(" "),
  });
}

export function getPracticeProblemFilterItems(): ProblemCatalogFilterItem[] {
  return PRACTICE_PROBLEMS.map(toPracticeProblemFilterItem);
}

export function getFilteredPracticeProblems(filters: ProblemCatalogFilters): PracticeProblem[] {
  return PRACTICE_PROBLEMS.filter((problem) =>
    matchesProblemCatalogItem(toPracticeProblemFilterItem(problem), filters),
  );
}

export const PRACTICE_PROBLEM_THEMES: readonly string[] = (() => {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const problem of PRACTICE_PROBLEMS) {
    if (!seen.has(problem.theme)) {
      seen.add(problem.theme);
      ordered.push(problem.theme);
    }
  }
  return ordered;
})();

export function getRelatedPracticeProblems(problem: PracticeProblem, limit = 4) {
  return PRACTICE_PROBLEMS.filter(
    (candidate) =>
      candidate.id !== problem.id &&
      candidate.subject === problem.subject &&
      (candidate.theme === problem.theme ||
        candidate.chapters.some((chapter) => problem.chapters.includes(chapter))),
  )
    .sort((a, b) => {
      const themeDelta = Number(b.theme === problem.theme) - Number(a.theme === problem.theme);
      if (themeDelta !== 0) return themeDelta;
      return Math.abs(a.difficulty - problem.difficulty) - Math.abs(b.difficulty - problem.difficulty);
    })
    .slice(0, limit);
}

export function getReferenceProblemsForChapter(
  chapterId: string,
  options: { subject?: Subject; level?: CourseLevel; limit?: number } = {},
): PracticeProblem[] {
  const { subject, level, limit = 2 } = options;
  return PRACTICE_PROBLEMS.filter((problem) => {
    if (!problem.chapters.includes(chapterId)) return false;
    if (subject && problem.subject !== subject) return false;
    if (level && !problem.levels.includes(level)) return false;
    return true;
  })
    .sort((a, b) => a.difficulty - b.difficulty)
    .slice(0, limit);
}

export { toProblemFilterItem };
