import Link from "next/link";
import { Icon } from "@/components/icons";
import { BookFilterDialog } from "./book-filter-dialog";
import {
  bookFilterHref,
  countActiveBookFilters,
  getBookKind,
  type BookFilterItem,
  type BookFilters,
} from "@/lib/content/book-filter-state";

type BookFiltersBarProps = {
  filters: BookFilters;
  items: BookFilterItem[];
  bookCount: number;
};

/**
 * Barre de filtres de la bibliothèque de livres.
 *
 * Même disposition que les autres sections : bouton d’ouverture du panneau,
 * filtres actifs en pastilles, réinitialisation et compte de résultats.
 */
export function BookFiltersBar({ filters, items, bookCount }: BookFiltersBarProps) {
  const chips = [
    ...filters.kinds.map((kindId) => ({
      key: `kind-${kindId}`,
      label: getBookKind(kindId)?.shortLabel ?? kindId,
      href: bookFilterHref({
        ...filters,
        kinds: filters.kinds.filter((id) => id !== kindId),
      }),
    })),
    ...filters.subjects.map((subject) => ({
      key: `subject-${subject}`,
      label: subject,
      href: bookFilterHref({
        ...filters,
        subjects: filters.subjects.filter((item) => item !== subject),
      }),
    })),
    ...filters.levels.map((level) => ({
      key: `level-${level}`,
      label: level,
      href: bookFilterHref({
        ...filters,
        levels: filters.levels.filter((item) => item !== level),
      }),
    })),
  ];

  const hasFilters = countActiveBookFilters(filters) > 0;

  return (
    <div className="paper-toolbar-wrap sticky-toolbar">
      <div className="paper-toolbar">
        <div className="paper-toolbar-main">
          <BookFilterDialog items={items} initialFilters={filters} />

          <div className="paper-active-filters" role="group" aria-label="Filtres actifs">
            {chips.length === 0 ? (
              <span className="paper-toolbar-hint">Tous les livres</span>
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
            <Link className="filter-reset" href="/bibliotheque">
              Tout effacer
            </Link>
          ) : null}

          <span className="library-count">
            <strong>{bookCount}</strong> livre{bookCount === 1 ? "" : "s"}
          </span>
        </div>
      </div>
    </div>
  );
}
