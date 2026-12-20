import Link from "next/link";
import { Icon } from "@/components/icons";
import { ResourceFilterDialog } from "./resource-filter-dialog";
import {
  countActiveResourceFilters,
  getResourceCategory,
  resourceFilterHref,
  type ResourceFilterItem,
  type ResourceFilters,
} from "@/lib/content/resource-filter-state";

type ResourceFiltersBarProps = {
  filters: ResourceFilters;
  items: ResourceFilterItem[];
  resourceCount: number;
};

/**
 * Barre de filtres de la bibliothèque de ressources.
 *
 * Même disposition que les cours, exercices et concours : un bouton qui ouvre
 * le panneau, les filtres actifs en pastilles, un lien de réinitialisation et
 * le compte de résultats.
 */
export function ResourceFiltersBar({ filters, items, resourceCount }: ResourceFiltersBarProps) {
  const chips = [
    ...filters.categories.map((categoryId) => ({
      key: `category-${categoryId}`,
      label: getResourceCategory(categoryId)?.label ?? categoryId,
      href: resourceFilterHref({
        ...filters,
        categories: filters.categories.filter((id) => id !== categoryId),
      }),
    })),
    ...filters.subjects.map((subject) => ({
      key: `subject-${subject}`,
      label: subject,
      href: resourceFilterHref({
        ...filters,
        subjects: filters.subjects.filter((item) => item !== subject),
      }),
    })),
    ...filters.levels.map((level) => ({
      key: `level-${level}`,
      label: level,
      href: resourceFilterHref({
        ...filters,
        levels: filters.levels.filter((item) => item !== level),
      }),
    })),
  ];

  const hasFilters = countActiveResourceFilters(filters) > 0;

  return (
    <div className="paper-toolbar-wrap sticky-toolbar">
      <div className="paper-toolbar">
        <div className="paper-toolbar-main">
          <ResourceFilterDialog items={items} initialFilters={filters} />

          <div className="paper-active-filters" role="group" aria-label="Filtres actifs">
            {chips.length === 0 ? (
              <span className="paper-toolbar-hint">Tous les rayons</span>
            ) : (
              chips.map((chip) => (
                <Link
                  key={chip.key}
                  className="filter-chip"
                  href={chip.href}
                  aria-label={`Retirer le filtre ${chip.label}`}
                >
                  <span>{chip.label}</span>
                  <Icon name="close" />
                </Link>
              ))
            )}
          </div>

          {hasFilters ? (
            <Link className="filter-reset" href="/ressources">
              Tout effacer
            </Link>
          ) : null}

          <span className="library-count">
            <strong>{resourceCount}</strong> ressource{resourceCount === 1 ? "" : "s"}
          </span>
        </div>
      </div>
    </div>
  );
}
