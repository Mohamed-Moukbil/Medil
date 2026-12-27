import { COURSE_LEVELS, type CourseLevel } from "./course-filter-state";
import { SUBJECTS, type Subject } from "./taxonomy";

/**
 * État des filtres de la bibliothèque de ressources.
 *
 * Trois facettes : le rayon (catégorie), la matière et la filière. Comme pour
 * les cours, les concours et les exercices, les valeurs d’une même facette
 * sont combinées avec un OU et les facettes entre elles avec un ET. Les
 * tableaux gardent l’ordre des options pour produire des URLs stables.
 */

export const RESOURCE_CATEGORY_IDS = [
  "fiches",
  "formulaires",
  "methodes",
  "outils",
  "liens",
] as const;
export type ResourceCategoryId = (typeof RESOURCE_CATEGORY_IDS)[number];

export type ResourceCategoryMeta = {
  id: ResourceCategoryId;
  label: string;
  description: string;
  tone: "lime" | "sky" | "peach" | "butter" | "mint";
};

export const RESOURCE_CATEGORIES: readonly ResourceCategoryMeta[] = [
  {
    id: "fiches",
    label: "Fiches & cours",
    description:
      "Cours complets, polycopiés et fiches de synthèse pour comprendre et réviser.",
    tone: "lime",
  },
  {
    id: "formulaires",
    label: "Formulaires",
    description:
      "Formulaires et mémos à garder sous la main pendant les exercices et les colles.",
    tone: "peach",
  },
  {
    id: "methodes",
    label: "Méthodes & entraînement",
    description:
      "Exercices, colles et plateformes d’entraînement pour passer du cours au geste.",
    tone: "sky",
  },
  {
    id: "outils",
    label: "Outils numériques",
    description:
      "LaTeX, calcul, simulations et prise de notes : les outils qui font gagner du temps.",
    tone: "mint",
  },
  {
    id: "liens",
    label: "Liens utiles",
    description:
      "Portails officiels, concours, orientation et vie étudiante : les bons raccourcis.",
    tone: "butter",
  },
];

export function getResourceCategory(id: ResourceCategoryId) {
  return RESOURCE_CATEGORIES.find((category) => category.id === id) ?? null;
}

/** Matières couvertes par les ressources. */
export const RESOURCE_SUBJECTS = SUBJECTS;
export type ResourceSubject = Subject;

/** Filières sans les classes étoile : leurs programmes sont ceux de la filière parente. */
export const RESOURCE_LEVELS = COURSE_LEVELS;
export type ResourceLevel = CourseLevel;

export type ResourceFilterItem = {
  category: ResourceCategoryId;
  subjects: readonly ResourceSubject[];
  levels: readonly ResourceLevel[];
  search?: string;
};

export type ResourceFilters = {
  categories: ResourceCategoryId[];
  subjects: ResourceSubject[];
  levels: ResourceLevel[];
  q: string;
};

export const EMPTY_RESOURCE_FILTERS: ResourceFilters = {
  categories: [],
  subjects: [],
  levels: [],
  q: "",
};

export function normalizeResourceSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function matchesResourceFilterItem(
  item: ResourceFilterItem,
  filters: ResourceFilters,
) {
  if (filters.categories.length > 0 && !filters.categories.includes(item.category)) {
    return false;
  }
  if (
    filters.subjects.length > 0 &&
    !filters.subjects.some((subject) => item.subjects.includes(subject))
  ) {
    return false;
  }
  if (filters.levels.length > 0 && !filters.levels.some((level) => item.levels.includes(level))) {
    return false;
  }
  if (filters.q) {
    const query = normalizeResourceSearch(filters.q);
    if (query && !(item.search ?? "").includes(query)) return false;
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

function foldLevel(value: string) {
  return value.replace(/\*+$/, "");
}

/** Lit les filtres depuis l’URL (`category`, `subject`, `level`). */
export function parseResourceFilters(
  params: Record<string, string | string[] | undefined> = {},
): ResourceFilters {
  const categories = paramValues(params.category);
  const subjects = paramValues(params.subject);
  const levels = paramValues(params.level);
  const qValue = Array.isArray(params.q) ? params.q[0] : params.q;

  return {
    categories: RESOURCE_CATEGORY_IDS.filter((category) => categories.includes(category)),
    subjects: RESOURCE_SUBJECTS.filter((subject) => subjects.includes(subject)),
    levels: RESOURCE_LEVELS.filter((level) =>
      levels.some((value) => foldLevel(value) === level),
    ),
    q: qValue?.trim() ?? "",
  };
}

/** Sérialise les filtres dans l’ordre catégorie → matière → filière. */
export function resourceFilterHref(filters: ResourceFilters) {
  const params = new URLSearchParams();

  const categories = RESOURCE_CATEGORY_IDS.filter((category) =>
    filters.categories.includes(category),
  );
  if (categories.length > 0) params.set("category", categories.join(","));

  const subjects = RESOURCE_SUBJECTS.filter((subject) => filters.subjects.includes(subject));
  if (subjects.length > 0) params.set("subject", subjects.join(","));

  const levels = RESOURCE_LEVELS.filter((level) => filters.levels.includes(level));
  if (levels.length > 0) params.set("level", levels.join(","));
  if (filters.q) params.set("q", filters.q);

  const query = params.toString();
  return query ? `/ressources?${query}` : "/ressources";
}

export function countActiveResourceFilters(filters: ResourceFilters) {
  return (
    new Set(filters.categories).size +
    new Set(filters.subjects).size +
    new Set(filters.levels).size +
    (filters.q ? 1 : 0)
  );
}

export type ResourceFacetCounts = {
  byCategory: { category: ResourceCategoryId; count: number }[];
  bySubject: { subject: ResourceSubject; count: number }[];
  byLevel: { level: ResourceLevel; count: number }[];
  totals: { categories: number; subjects: number; levels: number };
};

function countFacet<T extends string>(
  items: readonly ResourceFilterItem[],
  baseFilters: ResourceFilters,
  pick: (item: ResourceFilterItem) => readonly T[],
) {
  const counts = new Map<T, number>();
  let total = 0;

  for (const item of items) {
    if (!matchesResourceFilterItem(item, baseFilters)) continue;
    total += 1;
    for (const value of new Set(pick(item))) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }

  return { counts, total };
}

/** Compte les ressources par facette en retirant la facette comptée. */
export function computeResourceFacetCounts(
  items: readonly ResourceFilterItem[],
  filters: ResourceFilters,
): ResourceFacetCounts {
  const byCategory = countFacet(items, { ...filters, categories: [] }, (item) => [item.category]);
  const bySubject = countFacet(items, { ...filters, subjects: [] }, (item) => item.subjects);
  const byLevel = countFacet(items, { ...filters, levels: [] }, (item) => item.levels);

  return {
    byCategory: RESOURCE_CATEGORY_IDS.map((category) => ({
      category,
      count: byCategory.counts.get(category) ?? 0,
    })),
    bySubject: RESOURCE_SUBJECTS.map((subject) => ({
      subject,
      count: bySubject.counts.get(subject) ?? 0,
    })),
    byLevel: RESOURCE_LEVELS.map((level) => ({
      level,
      count: byLevel.counts.get(level) ?? 0,
    })),
    totals: {
      categories: byCategory.total,
      subjects: bySubject.total,
      levels: byLevel.total,
    },
  };
}

export function formatLevelLabel(levels: readonly CourseLevel[]) {
  if (levels.length === RESOURCE_LEVELS.length) return "Toutes filières";
  if (levels.length === 0) return "Aucune filière";
  return levels.join(" · ");
}
