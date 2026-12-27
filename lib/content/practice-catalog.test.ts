import { describe, expect, it } from "vitest";
import katex from "katex";
import {
  EMPTY_EXERCISE_CATALOG_FILTERS,
  computeExerciseCatalogFacetCounts,
  exerciseCatalogFilterHref,
  matchesExerciseCatalogItem,
  parseExerciseCatalogFilters,
} from "./exercise-catalog-filter";
import {
  EMPTY_PROBLEM_CATALOG_FILTERS,
  computeProblemCatalogFacetCounts,
  parseProblemCatalogFilters,
  problemCatalogFilterHref,
} from "./problem-catalog-filter";
import {
  PRACTICE_EXERCISES,
  getFilteredPracticeExercises,
  getPracticeExerciseFilterItems,
  toPracticeExerciseFilterItem,
  getPracticeExerciseChapterOptions,
  getReferenceExercisesForChapter,
} from "./practice-exercises";
import {
  PRACTICE_PROBLEMS,
  PRACTICE_PROBLEM_THEMES,
  getFilteredPracticeProblems,
  getPracticeProblem,
  getReferenceProblemsForChapter,
  toPracticeProblemFilterItem,
} from "./practice-problems";
import {
  PRACTICE_DIFFICULTIES,
  PRACTICE_SOURCE_IDS,
  PRACTICE_SOURCES,
  type PracticeSourceId,
} from "./practice-types";
import { COURSE_LEVELS } from "./course-filter-state";
import { SUBJECTS } from "./taxonomy";
import { TROESCH_PROBLEMS } from "./troesch-problems";

describe("banque d’exercices alignée sur les cours", () => {
  it("couvre toutes les filières, matières et sources", () => {
    const ids = new Set<string>();
    for (const exercise of PRACTICE_EXERCISES) {
      expect(ids.has(exercise.id), `id dupliqué ${exercise.id}`).toBe(false);
      ids.add(exercise.id);
      expect(exercise.title.trim().length).toBeGreaterThan(3);
      expect(exercise.chapters.length).toBeGreaterThan(0);
      expect(exercise.levels.length).toBeGreaterThan(0);
      expect(PRACTICE_DIFFICULTIES).toContain(exercise.difficulty);
      if (exercise.kind !== "sheet") {
        expect(exercise.statement.length).toBeGreaterThan(20);
      }
      expect("solution" in exercise).toBe(false);
      expect("answer" in exercise).toBe(false);
    }

    for (const level of COURSE_LEVELS) {
      expect(
        PRACTICE_EXERCISES.some((exercise) => exercise.levels.includes(level)),
        `aucun exercice pour ${level}`,
      ).toBe(true);
    }
    for (const subject of SUBJECTS) {
      expect(
        PRACTICE_EXERCISES.some((exercise) => exercise.subject === subject),
        `aucun exercice en ${subject}`,
      ).toBe(true);
    }
    for (const source of PRACTICE_SOURCE_IDS) {
      expect(
        PRACTICE_EXERCISES.some((exercise) => exercise.source === source),
        `aucun exercice pour la source ${source}`,
      ).toBe(true);
    }
    expect(PRACTICE_SOURCES).toHaveLength(PRACTICE_SOURCE_IDS.length);
  });

  it("propose des exercices rédigés complets et multi-questions", () => {
    const authored = PRACTICE_EXERCISES.filter((exercise) => exercise.kind !== "sheet");
    expect(authored.length).toBeGreaterThanOrEqual(80);
    for (const exercise of authored) {
      expect(exercise.statement.length, exercise.id).toBeGreaterThanOrEqual(400);
      expect(
        (exercise.statement.match(/<li>/g) ?? []).length,
        `${exercise.id} : questions manquantes`,
      ).toBeGreaterThanOrEqual(4);
      expect(exercise.hint, `${exercise.id} : indication manquante`).toBeTruthy();
      expect(exercise.hint ?? "", `${exercise.id} : bloc HTML dans l’indication`).not.toMatch(
        /<(p|div|ol|ul|li|h[1-6]|blockquote|pre)\b/i,
      );
      expect(
        Object.keys(exercise).filter((key) => /solution|answer|correction|hasCorrection/i.test(key)),
        exercise.id,
      ).toEqual([]);
    }
  });

  it("expose des exercices de référence pour les chapitres clés", () => {
    const expectations: Array<[string, "Maths" | "Physique" | "Informatique", "MPSI" | "PCSI" | "MP" | "PSI"]> = [
      ["nombres-complexes", "Maths", "MPSI"],
      ["integration", "Maths", "PCSI"],
      ["diagonalisation-trigonalisation", "Maths", "MP"],
      ["espaces-prehilbertiens-reels-psi", "Maths", "PSI"],
      ["formation-des-images", "Physique", "MPSI"],
      ["champ-force-centrale", "Physique", "MP"],
      ["algorithmes-dichotomiques", "Informatique", "MPSI"],
      ["files-priorite-tas", "Informatique", "PSI"],
    ];
    for (const [chapterId, subject, level] of expectations) {
      const exercises = getReferenceExercisesForChapter(chapterId, { subject, level });
      expect(exercises.length, `${chapterId} ${subject} ${level}`).toBeGreaterThan(0);
    }
    expect(getPracticeExerciseChapterOptions().length).toBeGreaterThan(20);
  });

  it("filtre par source, difficulté et chapitre", () => {
    const items = getPracticeExerciseFilterItems();
    const medilDifficulty3 = getFilteredPracticeExercises({
      sources: ["medil"],
      subjects: [],
      levels: [],
      difficulties: [3],
      chapters: [],
      q: "",
    });
    expect(medilDifficulty3.length).toBeGreaterThan(0);
    expect(
      medilDifficulty3.every(
        (exercise) => exercise.source === "medil" && exercise.difficulty === 3,
      ),
    ).toBe(true);

    const counts = computeExerciseCatalogFacetCounts(items, EMPTY_EXERCISE_CATALOG_FILTERS);
    expect(counts.totals.sources).toBe(PRACTICE_EXERCISES.length);
    expect(counts.bySource.medil).toBeGreaterThan(20);
    expect(counts.bySource["henri-iv"]).toBeGreaterThan(10);
    expect(counts.byDifficulty[3]).toBeGreaterThan(0);

    const filters = parseExerciseCatalogFilters({
      source: "medil,bibmath",
      level: "MP*,PSI",
      difficulty: "3/5,5",
      chapter: "nombres-complexes",
    });
    expect(filters.sources).toEqual(["medil", "bibmath"]);
    expect(filters.levels).toEqual(["MP", "PSI"]);
    expect(filters.difficulties).toEqual([3, 5]);
    expect(filters.chapters).toEqual(["nombres-complexes"]);
    expect(exerciseCatalogFilterHref(filters)).toContain("/exercices?source=medil%2Cbibmath");
    expect(
      matchesExerciseCatalogItem(
        toPracticeExerciseFilterItem(PRACTICE_EXERCISES[0]),
        filters,
      ),
    ).toBe(false);
  });
});

describe("banque de problèmes multi-sources", () => {
  it("inclut les 91 problèmes Troesch et couvre les sources, filières et difficultés", () => {
    expect(PRACTICE_PROBLEMS.length).toBeGreaterThanOrEqual(91 + 30);
    const ids = new Set<string>();
    for (const problem of PRACTICE_PROBLEMS) {
      expect(ids.has(problem.id), `id dupliqué ${problem.id}`).toBe(false);
      ids.add(problem.id);
      expect(problem.title.trim().length).toBeGreaterThan(3);
      expect(problem.chapters.length).toBeGreaterThan(0);
      expect(PRACTICE_DIFFICULTIES).toContain(problem.difficulty);
      if (problem.kind !== "pdf") {
        expect((problem.statement ?? "").length).toBeGreaterThan(20);
      }
      expect("solution" in problem).toBe(false);
      expect("answer" in problem).toBe(false);
    }

    for (const source of PRACTICE_SOURCE_IDS) {
      expect(
        PRACTICE_PROBLEMS.some((problem) => problem.source === source),
        `aucun problème pour ${source}`,
      ).toBe(true);
    }
    for (const level of COURSE_LEVELS) {
      expect(
        PRACTICE_PROBLEMS.some((problem) => problem.levels.includes(level)),
        `aucun problème pour ${level}`,
      ).toBe(true);
    }
    for (const subject of SUBJECTS) {
      expect(
        PRACTICE_PROBLEMS.some((problem) => problem.subject === subject),
        `aucun problème en ${subject}`,
      ).toBe(true);
    }
    for (const troesch of TROESCH_PROBLEMS) {
      expect(getPracticeProblem(troesch.id)).not.toBeNull();
    }
    expect(getPracticeProblem("medil-prob-mpsi-somme-binomiale")).not.toBeNull();
    expect(getPracticeProblem("prob030")).toBeNull();
  });

  it("propose des problèmes structurés en parties et multi-questions", () => {
    const authored = PRACTICE_PROBLEMS.filter((problem) => problem.kind !== "pdf");
    expect(authored.length).toBeGreaterThanOrEqual(30);
    for (const problem of authored) {
      const statement = problem.statement ?? "";
      const questions = (statement.match(/<li>/g) ?? []).length;
      const parts = (statement.match(/<ol\b/g) ?? []).length;
      expect(statement.length, problem.id).toBeGreaterThanOrEqual(1000);
      expect(questions, `${problem.id} : questions insuffisantes`).toBeGreaterThanOrEqual(8);
      expect(parts, `${problem.id} : parties insuffisantes`).toBeGreaterThanOrEqual(3);
      expect(statement, `${problem.id} : parties titrées manquantes`).toMatch(/<strong>Partie [A-Z]/);
      expect(problem.hint, `${problem.id} : indication manquante`).toBeTruthy();
      expect(
        Object.keys(problem).filter((key) => /solution|answer|correction|hasCorrection/i.test(key)),
        problem.id,
      ).toEqual([]);
    }
  });

  it("filtre par source, difficulté, thème et recherche", () => {
    const filters = parseProblemCatalogFilters(
      {
        source: "troesch",
        difficulty: "3/5",
        theme: "Probabilités",
      },
      PRACTICE_PROBLEM_THEMES,
    );
    const filtered = getFilteredPracticeProblems(filters);
    expect(filtered.length).toBeGreaterThan(0);
    expect(
      filtered.every(
        (problem) =>
          problem.source === "troesch" &&
          problem.difficulty === 3 &&
          problem.theme === "Probabilités",
      ),
    ).toBe(true);

    const bySource: Record<PracticeSourceId, number> = {} as Record<PracticeSourceId, number>;
    const items = PRACTICE_PROBLEMS.map(toPracticeProblemFilterItem);
    const counts = computeProblemCatalogFacetCounts(items, EMPTY_PROBLEM_CATALOG_FILTERS);
    for (const source of PRACTICE_SOURCE_IDS) bySource[source] = counts.bySource[source];
    expect(bySource.troesch).toBeGreaterThanOrEqual(91);
    expect(bySource.medil).toBeGreaterThan(10);
    expect(counts.totals.difficulties).toBe(PRACTICE_PROBLEMS.length);
    expect(problemCatalogFilterHref(filters)).toContain("source=troesch");
    expect(getReferenceProblemsForChapter("nombres-complexes", { subject: "Maths", level: "MPSI" }).length).toBeGreaterThan(0);
  });
});

function renderMathOrThrow(expression: string, display = false) {
  const html = katex.renderToString(expression, {
    displayMode: display,
    throwOnError: true,
    strict: false,
    trust: false,
    output: "html",
  });
  expect(html).not.toContain("katex-error");
}

function assertValidLatex(id: string, field: string, value: string | undefined) {
  if (!value) return;
  let remainder = value.replace(/\$\$([\s\S]+?)\$\$/g, (_, expression: string) => {
    renderMathOrThrow(expression, true);
    return " ";
  });
  remainder = remainder.replace(/\$([^$]+?)\$/g, (_, expression: string) => {
    renderMathOrThrow(expression, false);
    return " ";
  });
  expect(remainder, `${id} ${field} : délimiteur $ non fermé`).not.toContain("$");
}

describe("rendu LaTeX de la banque d’entraînement", () => {
  it("toutes les formules des exercices et problèmes sont valides", () => {
    for (const exercise of PRACTICE_EXERCISES) {
      assertValidLatex(exercise.id, "statement", exercise.statement);
      assertValidLatex(exercise.id, "hint", exercise.hint);
      assertValidLatex(exercise.id, "teaser", exercise.teaser);
      if (exercise.equation) renderMathOrThrow(exercise.equation, true);
    }
    for (const problem of PRACTICE_PROBLEMS) {
      assertValidLatex(problem.id, "statement", problem.statement);
      assertValidLatex(problem.id, "hint", problem.hint);
      assertValidLatex(problem.id, "teaser", problem.teaser);
    }
  });
});
