import { describe, expect, it } from "vitest";
import {
  PROBLEM_DIFFICULTIES,
  PROBLEM_DURATIONS,
  PROBLEM_THEMES,
  EMPTY_PROBLEM_FILTERS,
  computeProblemFacetCounts,
  countActiveProblemFilters,
  formatProblemDuration,
  matchesProblemFilterItem,
  parseProblemFilters,
  problemFilterHref,
  toProblemDuration,
  type ProblemFilters,
} from "./problem-filter-state";
import {
  TROESCH_OMITTED_PROBLEMS,
  TROESCH_PROBLEMS,
  TROESCH_PROBLEM_COUNT,
  TROESCH_SOURCE_PAGE_URL,
  formatProblemSize,
  getFilteredProblems,
  getProblemFilterItems,
  getTroeschProblem,
  groupProblemsByTheme,
  toProblemFilterItem,
} from "./troesch-problems";

describe("sélection de problèmes d’Alain Troesch", () => {
  it("expose les 91 PDF vérifiés et signale les entrées écartées", () => {
    expect(TROESCH_PROBLEMS).toHaveLength(91);
    expect(TROESCH_PROBLEM_COUNT).toBe(91);
    expect(TROESCH_SOURCE_PAGE_URL).toBe(
      "http://alain.troesch.free.fr/problemesMPSI.html",
    );
    expect(TROESCH_OMITTED_PROBLEMS.map((problem) => problem.id)).toEqual([
      "prob030",
      "prob053",
    ]);

    const numbers = TROESCH_PROBLEMS.map((problem) => problem.number);
    expect(new Set(numbers).size).toBe(91);
    expect(Math.min(...numbers)).toBe(1);
    expect(Math.max(...numbers)).toBe(94);
    // prob086 pointait vers le PDF déjà listé sous prob084 : une seule fiche.
    expect([...new Set(Array.from({ length: 94 }, (_, i) => i + 1))].filter(
      (number) => !numbers.includes(number),
    )).toEqual([30, 53, 86]);

    for (const omitted of TROESCH_OMITTED_PROBLEMS) {
      expect(getTroeschProblem(omitted.id)).toBeNull();
    }
  });

  it("ne contient que des fiches complètes et cohérentes", () => {
    const ids = new Set<string>();
    const urls = new Set<string>();

    for (const problem of TROESCH_PROBLEMS) {
      expect(problem.id).toMatch(/^prob\d{3}$/);
      expect(ids.has(problem.id), `id dupliqué : ${problem.id}`).toBe(false);
      ids.add(problem.id);

      expect(problem.title.trim().length).toBeGreaterThan(0);
      expect(problem.pdfTitle.trim().length).toBeGreaterThan(0);
      expect(PROBLEM_THEMES).toContain(problem.theme);
      expect(PROBLEM_DIFFICULTIES).toContain(problem.difficulty);
      expect(problem.pages).toBeGreaterThan(0);
      expect(problem.bytes).toBeGreaterThan(0);
      expect(problem.hasCorrection).toBe(true);
      expect(problem.pdfFile).toBe(`${problem.id}.pdf`);
      expect(problem.pdfUrl).toBe(
        `http://alain.troesch.free.fr/ProblemesMPSI/${problem.pdfFile}`,
      );
      expect(urls.has(problem.pdfUrl)).toBe(false);
      urls.add(problem.pdfUrl);
      expect(getTroeschProblem(problem.id)).toBe(problem);
    }

    expect(getTroeschProblem("prob030")).toBeNull();
    expect(getTroeschProblem("prob999")).toBeNull();
  });

  it("garde les données source telles quelles et normalise les durées d’affichage", () => {
    const prob067 = getTroeschProblem("prob067");
    expect(prob067?.duration).toBe("1h30h");
    expect(formatProblemDuration("1h30h")).toBe("1h30");
    expect(toProblemDuration("1h30h")).toBe("1h30");
    expect(formatProblemDuration("4h")).toBe("4h");

    // Les valeurs présentes dans les PDF sont toutes couvertes par le filtre.
    const durations = new Set(
      TROESCH_PROBLEMS.map((problem) => toProblemDuration(problem.duration)),
    );
    expect([...durations].sort()).toEqual([...PROBLEM_DURATIONS].sort());
    expect(formatProblemSize(192_379)).toBe("188 Ko");
    expect(formatProblemSize(429_327)).toBe("419 Ko");
    expect(formatProblemSize(5 * 1024 * 1024)).toBe("5 Mo");
  });

  it("conserve l’ordre du sommaire source pour les thèmes", () => {
    const themeOrder = TROESCH_PROBLEMS.reduce<string[]>((order, problem) => {
      if (!order.includes(problem.theme)) order.push(problem.theme);
      return order;
    }, []);

    expect([...PROBLEM_THEMES]).toEqual(themeOrder);
    expect(groupProblemsByTheme(TROESCH_PROBLEMS).map((group) => group.theme)).toEqual(
      themeOrder,
    );
    expect(groupProblemsByTheme(TROESCH_PROBLEMS).reduce(
      (total, group) => total + group.problems.length,
      0,
    )).toBe(91);
  });
});

describe("filtres de la sélection de problèmes", () => {
  it("lit, normalise et sérialise les filtres depuis l’URL", () => {
    const filters = parseProblemFilters({
      theme: ["Probabilités", "Arithmétique"],
      duration: "4h,1h30",
      difficulty: "5/5,3/5",
    });

    expect(filters).toEqual({
      themes: ["Arithmétique", "Probabilités"],
      durations: ["1h30", "4h"],
      difficulties: ["3/5", "5/5"],
    });
    expect(problemFilterHref(filters)).toBe(
      "/problemes?theme=Arithm%C3%A9tique%2CProbabilit%C3%A9s&duration=1h30%2C4h&difficulty=3%2F5%2C5%2F5",
    );
    expect(problemFilterHref(EMPTY_PROBLEM_FILTERS)).toBe("/problemes");
    expect(parseProblemFilters({})).toEqual(EMPTY_PROBLEM_FILTERS);
    expect(
      parseProblemFilters({
        theme: "Thème inconnu",
        duration: "12h",
        difficulty: "6/5",
      }),
    ).toEqual(EMPTY_PROBLEM_FILTERS);
  });

  it("combine les valeurs d’une facette en OU et les facettes en ET", () => {
    expect(
      getFilteredProblems({
        themes: ["Probabilités", "Combinatoire"],
        durations: [],
        difficulties: [],
      }).every((problem) =>
        ["Probabilités", "Combinatoire"].includes(problem.theme),
      ),
    ).toBe(true);

    const filtered = getFilteredProblems({
      themes: ["Probabilités"],
      durations: ["1h"],
      difficulties: ["1/5"],
    });
    expect(filtered.map((problem) => problem.id)).toEqual(["prob092"]);
    expect(filtered).toHaveLength(1);

    const none = getFilteredProblems({
      themes: ["Probabilités"],
      durations: ["6h"],
      difficulties: ["1/5"],
    });
    expect(none).toEqual([]);

    const item = toProblemFilterItem(TROESCH_PROBLEMS[0]);
    expect(
      matchesProblemFilterItem(item, {
        themes: [item.theme],
        durations: [item.duration],
        difficulties: [item.difficulty],
      }),
    ).toBe(true);
    expect(
      matchesProblemFilterItem(item, {
        themes: [],
        durations: [],
        difficulties: ["1/5"],
      }),
    ).toBe(item.difficulty === "1/5");
  });

  it("compte les facettes en retirant la facette courante et les filtres actifs", () => {
    const items = getProblemFilterItems();
    const empty = computeProblemFacetCounts(items, EMPTY_PROBLEM_FILTERS);
    expect(empty.totals).toEqual({ themes: 91, durations: 91, difficulties: 91 });
    expect(empty.byTheme.find((entry) => entry.theme === "Probabilités")?.count).toBe(3);

    const filters: ProblemFilters = {
      themes: ["Probabilités"],
      durations: ["1h"],
      difficulties: [],
    };
    const counts = computeProblemFacetCounts(items, filters);

    // Thème retiré : les problèmes de 1h toutes catégories.
    expect(counts.totals.themes).toBe(8);
    // Durée retirée : tous les problèmes de Probabilités.
    expect(counts.totals.durations).toBe(3);
    expect(counts.byDuration.find((entry) => entry.duration === "1h")?.count).toBe(1);
    expect(counts.byDuration.find((entry) => entry.duration === "4h")?.count).toBe(1);
    // Difficulté retirée : les problèmes de Probabilités pendant 1h.
    expect(counts.totals.difficulties).toBe(1);
    expect(counts.byDifficulty.map((entry) => entry.difficulty)).toEqual([
      ...PROBLEM_DIFFICULTIES,
    ]);

    expect(countActiveProblemFilters(EMPTY_PROBLEM_FILTERS)).toBe(0);
    expect(
      countActiveProblemFilters({
        themes: ["Probabilités", "Probabilités"],
        durations: ["1h"],
        difficulties: ["1/5", "2/5"],
      }),
    ).toBe(4);
  });

  it("regroupe les problèmes filtrés sans thème vide", () => {
    const groups = groupProblemsByTheme(
      getFilteredProblems({
        themes: ["Probabilités"],
        durations: [],
        difficulties: [],
      }),
    );

    expect(groups).toHaveLength(1);
    expect(groups[0].theme).toBe("Probabilités");
    expect(groups[0].problems).toHaveLength(3);
    expect(groupProblemsByTheme([])).toEqual([]);
  });
});
