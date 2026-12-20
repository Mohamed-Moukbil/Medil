/**
 * État des filtres de la sélection de problèmes d’Alain Troesch.
 *
 * Trois facettes : le thème, la durée et la difficulté. Comme pour les autres
 * bibliothèques, les valeurs d’une même facette sont combinées avec un OU et
 * les facettes entre elles avec un ET. L’URL reste la source de vérité.
 */

/** Thèmes dans l’ordre du sommaire source d’Alain Troesch. */
export const PROBLEM_THEMES = [
  "Logique et langage ensembliste",
  "Arithmétique",
  "Nombres complexes et trigonométrie",
  "Algèbre linéaire, matrices",
  "Polynômes",
  "Manipulations de réels",
  "Structures algébriques",
  "Analyse réelle (continuité, dérivabilité)",
  "Études asymptotiques, DL",
  "Intégration",
  "Suites et séries",
  "Combinatoire",
  "Probabilités",
] as const;
export type ProblemTheme = (typeof PROBLEM_THEMES)[number];

/**
 * Durées normalisées pour le filtre. Le PDF de prob067 indique « 1h30h » :
 * la coquille est conservée dans les données brutes et rattachée à 1h30.
 */
export const PROBLEM_DURATIONS = [
  "1h",
  "1h30",
  "2h",
  "3h",
  "3 à 4h",
  "4h",
  "> 4h",
  "5h",
  "5 à 6h",
  "6h",
] as const;
export type ProblemDuration = (typeof PROBLEM_DURATIONS)[number];

export const PROBLEM_DIFFICULTIES = [
  "1/5",
  "2/5",
  "3/5",
  "4/5",
  "5/5",
  "5/5 +",
  "5/5 ++",
] as const;
export type ProblemDifficulty = (typeof PROBLEM_DIFFICULTIES)[number];

export type ProblemFilterItem = {
  theme: ProblemTheme;
  duration: ProblemDuration;
  difficulty: ProblemDifficulty;
};

export type ProblemFilters = {
  themes: ProblemTheme[];
  durations: ProblemDuration[];
  difficulties: ProblemDifficulty[];
};

export const EMPTY_PROBLEM_FILTERS: ProblemFilters = {
  themes: [],
  durations: [],
  difficulties: [],
};

/** Normalise la seule coquille de durée connue dans les PDF. */
export function toProblemDuration(duration: string): ProblemDuration {
  return (duration === "1h30h" ? "1h30" : duration) as ProblemDuration;
}

export function formatProblemDuration(duration: string) {
  return toProblemDuration(duration);
}

export function matchesProblemFilterItem(
  item: ProblemFilterItem,
  filters: ProblemFilters,
) {
  if (filters.themes.length > 0 && !filters.themes.includes(item.theme)) return false;
  if (filters.durations.length > 0 && !filters.durations.includes(item.duration)) {
    return false;
  }
  if (
    filters.difficulties.length > 0 &&
    !filters.difficulties.includes(item.difficulty)
  ) {
    return false;
  }
  return true;
}

function paramValues(value: string | string[] | undefined) {
  if (!value) return [];
  return (Array.isArray(value) ? value : [value])
    .flatMap((entry) => entry.split(","))
    .map((entry) => entry.trim())
    .filter(Boolean);
}

/** Lit les filtres depuis l’URL. */
export function parseProblemFilters(
  params: Record<string, string | string[] | undefined> = {},
): ProblemFilters {
  const themes = paramValues(params.theme);
  const durations = paramValues(params.duration);
  const difficulties = paramValues(params.difficulty);

  return {
    themes: PROBLEM_THEMES.filter((theme) => themes.includes(theme)),
    durations: PROBLEM_DURATIONS.filter((duration) => durations.includes(duration)),
    difficulties: PROBLEM_DIFFICULTIES.filter((difficulty) =>
      difficulties.includes(difficulty),
    ),
  };
}

/** Sérialise les filtres dans l’ordre thème → durée → difficulté. */
export function problemFilterHref(filters: ProblemFilters) {
  const params = new URLSearchParams();

  const themes = PROBLEM_THEMES.filter((theme) => filters.themes.includes(theme));
  if (themes.length > 0) params.set("theme", themes.join(","));

  const durations = PROBLEM_DURATIONS.filter((duration) =>
    filters.durations.includes(duration),
  );
  if (durations.length > 0) params.set("duration", durations.join(","));

  const difficulties = PROBLEM_DIFFICULTIES.filter((difficulty) =>
    filters.difficulties.includes(difficulty),
  );
  if (difficulties.length > 0) params.set("difficulty", difficulties.join(","));

  const query = params.toString();
  return query ? `/problemes?${query}` : "/problemes";
}

export function countActiveProblemFilters(filters: ProblemFilters) {
  return (
    new Set(filters.themes).size +
    new Set(filters.durations).size +
    new Set(filters.difficulties).size
  );
}

export type ProblemFacetCounts = {
  byTheme: { theme: ProblemTheme; count: number }[];
  byDuration: { duration: ProblemDuration; count: number }[];
  byDifficulty: { difficulty: ProblemDifficulty; count: number }[];
  totals: { themes: number; durations: number; difficulties: number };
};

function countFacet<T extends string>(
  items: readonly ProblemFilterItem[],
  baseFilters: ProblemFilters,
  pick: (item: ProblemFilterItem) => T,
) {
  const counts = new Map<T, number>();
  let total = 0;

  for (const item of items) {
    if (!matchesProblemFilterItem(item, baseFilters)) continue;
    total += 1;
    const value = pick(item);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  return { counts, total };
}

/** Compte les problèmes par facette en retirant la facette comptée. */
export function computeProblemFacetCounts(
  items: readonly ProblemFilterItem[],
  filters: ProblemFilters,
): ProblemFacetCounts {
  const byTheme = countFacet(items, { ...filters, themes: [] }, (item) => item.theme);
  const byDuration = countFacet(
    items,
    { ...filters, durations: [] },
    (item) => item.duration,
  );
  const byDifficulty = countFacet(
    items,
    { ...filters, difficulties: [] },
    (item) => item.difficulty,
  );

  return {
    byTheme: PROBLEM_THEMES.map((theme) => ({
      theme,
      count: byTheme.counts.get(theme) ?? 0,
    })),
    byDuration: PROBLEM_DURATIONS.map((duration) => ({
      duration,
      count: byDuration.counts.get(duration) ?? 0,
    })),
    byDifficulty: PROBLEM_DIFFICULTIES.map((difficulty) => ({
      difficulty,
      count: byDifficulty.counts.get(difficulty) ?? 0,
    })),
    totals: {
      themes: byTheme.total,
      durations: byDuration.total,
      difficulties: byDifficulty.total,
    },
  };
}
