import Link from "next/link";
import { Icon } from "@/components/icons";
import { ProblemFilterDialog } from "./problem-filter-dialog";
import {
  countActiveProblemFilters,
  formatProblemDuration,
  problemFilterHref,
  type ProblemFilterItem,
  type ProblemFilters,
} from "@/lib/content/problem-filter-state";

type ProblemFiltersBarProps = {
  filters: ProblemFilters;
  items: ProblemFilterItem[];
  problemCount: number;
};

/**
 * Barre de filtres de la sélection de problèmes d’Alain Troesch.
 *
 * Même disposition que les autres bibliothèques : bouton d’ouverture du
 * panneau, filtres actifs en pastilles, réinitialisation et compte de
 * résultats.
 */
export function ProblemFiltersBar({
  filters,
  items,
  problemCount,
}: ProblemFiltersBarProps) {
  const chips = [
    ...filters.themes.map((theme) => ({
      key: `theme-${theme}`,
      label: theme,
      href: problemFilterHref({
        ...filters,
        themes: filters.themes.filter((item) => item !== theme),
      }),
    })),
    ...filters.durations.map((duration) => ({
      key: `duration-${duration}`,
      label: formatProblemDuration(duration),
      href: problemFilterHref({
        ...filters,
        durations: filters.durations.filter((item) => item !== duration),
      }),
    })),
    ...filters.difficulties.map((difficulty) => ({
      key: `difficulty-${difficulty}`,
      label: `Difficulté ${difficulty}`,
      href: problemFilterHref({
        ...filters,
        difficulties: filters.difficulties.filter((item) => item !== difficulty),
      }),
    })),
  ];

  const hasFilters = countActiveProblemFilters(filters) > 0;

  return (
    <div className="paper-toolbar-wrap sticky-toolbar">
      <div className="paper-toolbar">
        <div className="paper-toolbar-main">
          <ProblemFilterDialog items={items} initialFilters={filters} />

          <div className="paper-active-filters" role="group" aria-label="Filtres actifs">
            {chips.length === 0 ? (
              <span className="paper-toolbar-hint">Tous les thèmes</span>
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
            <Link className="filter-reset" href="/problemes">
              Tout effacer
            </Link>
          ) : null}

          <span className="library-count">
            <strong>{problemCount}</strong> problème{problemCount === 1 ? "" : "s"}
          </span>
        </div>
      </div>
    </div>
  );
}
