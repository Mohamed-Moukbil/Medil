import type { Subject } from "./taxonomy";

/**
 * Filtres de la banque de concours.
 *
 * Les valeurs d'un même filtre sont combinées avec un OU, les filtres entre
 * eux avec un ET. Les tableaux sont conservés dans l'ordre des options pour
 * que les URLs restent stables d'une navigation à l'autre.
 */
export type PaperFilterState = {
  schools: string[];
  subjects: Subject[];
  tracks: string[];
  years: number[];
  corrected: boolean;
  q: string;
};

/** Version compacte d'un sujet, envoyée au panneau de filtres côté client. */
export type PaperFilterItem = {
  id: string;
  school: string;
  subject: Subject;
  track: string | null;
  year: number;
  correction: boolean;
  /** Texte déjà normalisé (minuscules, sans accents) pour la recherche. */
  search: string;
};

export type PaperFilterSource = {
  id: string;
  school: string;
  subject: Subject;
  track: string | null;
  year: number;
  correction: boolean;
  title: string;
  short?: string | null;
};

export type PaperFilterSearchParams = Record<string, string | string[] | undefined>;

export type PaperFilterOptions = {
  schools?: readonly string[];
  subjects?: readonly Subject[];
  tracks?: readonly string[];
  years?: readonly number[];
};

export const EMPTY_PAPER_FILTERS: PaperFilterState = {
  schools: [],
  subjects: [],
  tracks: [],
  years: [],
  corrected: false,
  q: "",
};

export function normalizeFilterText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function toPaperFilterItem(paper: PaperFilterSource): PaperFilterItem {
  return {
    id: paper.id,
    school: paper.school,
    subject: paper.subject,
    track: paper.track,
    year: paper.year,
    correction: paper.correction,
    search: normalizeFilterText(
      [paper.title, paper.school, paper.short ?? "", paper.subject, paper.track ?? "", String(paper.year)].join(" "),
    ),
  };
}

function readValues(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value : typeof value === "string" ? [value] : [];
  return raw.flatMap((entry) => entry.split(",")).map((entry) => entry.trim()).filter(Boolean);
}

function unique<T>(values: T[]) {
  return [...new Set(values)];
}

/** Garde l'ordre des options et élimine les valeurs inconnues. */
function canonicalize<T>(values: T[], options?: readonly T[]) {
  const selected = new Set(unique(values));
  if (!options) return [...selected];
  return options.filter((option) => selected.has(option));
}

/**
 * Lit les filtres depuis les searchParams. Les paramètres répétés et les
 * listes séparées par des virgules sont acceptés :
 * `?school=CCINP&school=X/ENS` ou `?school=CCINP,X/ENS`.
 */
export function parsePaperFilters(
  params: PaperFilterSearchParams,
  options: PaperFilterOptions = {},
): PaperFilterState {
  const schools = canonicalize(
    readValues(params.school).filter((value) => !options.schools || options.schools.includes(value)),
    options.schools,
  );

  const subjects = canonicalize(
    readValues(params.subject).filter(
      (value): value is Subject => !options.subjects || options.subjects.includes(value as Subject),
    ) as Subject[],
    options.subjects,
  );

  const tracks = canonicalize(
    readValues(params.track).filter((value) => !options.tracks || options.tracks.includes(value)),
    options.tracks,
  );

  const years = unique(
    readValues(params.year)
      .map((value) => Number.parseInt(value, 10))
      .filter((value) => Number.isInteger(value) && value > 0)
      .filter((value) => !options.years || options.years.includes(value)),
  ).sort((a, b) => b - a);

  const corrected = readValues(params.corrected).some((value) =>
    ["1", "true", "on", "oui"].includes(value.toLowerCase()),
  );

  const qValue = Array.isArray(params.q) ? params.q[0] : params.q;

  return {
    schools,
    subjects,
    tracks,
    years: options.years ? canonicalize(years, options.years) : years,
    corrected,
    q: qValue?.trim() ?? "",
  };
}

export function matchesPaperFilters(item: PaperFilterItem, filters: PaperFilterState) {
  if (filters.schools.length > 0 && !filters.schools.includes(item.school)) return false;
  if (filters.subjects.length > 0 && !filters.subjects.includes(item.subject)) return false;
  if (filters.tracks.length > 0 && (!item.track || !filters.tracks.includes(item.track))) return false;
  if (filters.years.length > 0 && !filters.years.includes(item.year)) return false;
  if (filters.corrected && !item.correction) return false;

  const query = filters.q ? normalizeFilterText(filters.q) : "";
  if (query && !item.search.includes(query)) return false;

  return true;
}

export function filterPaperItems(items: PaperFilterItem[], filters: PaperFilterState) {
  return items.filter((item) => matchesPaperFilters(item, filters));
}

export type PaperFacetKey = "schools" | "subjects" | "tracks" | "years";

export type PaperFacetCount = {
  /** Nombre de résultats par valeur de la facette (clé = valeur en texte). */
  counts: Record<string, number>;
  /** Nombre de résultats si cette facette n’était pas filtrée. */
  total: number;
};

export type PaperFacetCounts = Record<PaperFacetKey, PaperFacetCount>;

function withoutPaperFacet(filters: PaperFilterState, facet: PaperFacetKey): PaperFilterState {
  switch (facet) {
    case "schools":
      return { ...filters, schools: [] };
    case "subjects":
      return { ...filters, subjects: [] };
    case "tracks":
      return { ...filters, tracks: [] };
    case "years":
      return { ...filters, years: [] };
  }
}

/**
 * Compte les valeurs de chaque facette en ignorant le filtre de la facette
 * elle-même (mais en conservant les autres), comme dans le panneau de filtres.
 * Les valeurs absentes (filière nulle) ne sont pas comptées, mais restent dans
 * le total de la facette.
 */
export function computePaperFacetCounts(
  items: PaperFilterItem[],
  filters: PaperFilterState,
): PaperFacetCounts {
  const countFacet = <Value extends string | number>(
    facet: PaperFacetKey,
    pick: (item: PaperFilterItem) => Value | null,
  ): PaperFacetCount => {
    const base = withoutPaperFacet(filters, facet);
    const counts: Record<string, number> = {};
    let total = 0;

    for (const item of items) {
      if (!matchesPaperFilters(item, base)) continue;
      total += 1;
      const value = pick(item);
      if (value === null) continue;
      const key = String(value);
      counts[key] = (counts[key] ?? 0) + 1;
    }

    return { counts, total };
  };

  return {
    schools: countFacet("schools", (item) => item.school),
    subjects: countFacet("subjects", (item) => item.subject),
    tracks: countFacet("tracks", (item) => item.track),
    years: countFacet("years", (item) => item.year),
  };
}

/** Nombre de valeurs actives, utilisé pour la pastille du bouton « Filtres ». */
export function countActivePaperFilters(filters: PaperFilterState) {
  return (
    filters.schools.length +
    filters.subjects.length +
    filters.tracks.length +
    filters.years.length +
    (filters.corrected ? 1 : 0) +
    (filters.q ? 1 : 0)
  );
}

export function hasActivePaperFilters(filters: PaperFilterState) {
  return countActivePaperFilters(filters) > 0;
}

export function paperFilterSearchParams(filters: PaperFilterState, page?: number) {
  const params = new URLSearchParams();
  if (filters.schools.length > 0) params.set("school", filters.schools.join(","));
  if (filters.subjects.length > 0) params.set("subject", filters.subjects.join(","));
  if (filters.tracks.length > 0) params.set("track", filters.tracks.join(","));
  if (filters.years.length > 0) params.set("year", filters.years.join(","));
  if (filters.corrected) params.set("corrected", "1");
  if (filters.q) params.set("q", filters.q);
  if (page && page > 1) params.set("page", String(page));
  return params;
}

export function paperFilterHref(
  filters: PaperFilterState,
  { page, hash = "#sujets" }: { page?: number; hash?: string } = {},
) {
  const query = paperFilterSearchParams(filters, page).toString();
  return `${query ? `/concours?${query}` : "/concours"}${hash}`;
}
