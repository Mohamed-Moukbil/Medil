import Link from "next/link";
import { Icon } from "@/components/icons";
import { getExerciseChapter } from "@/lib/content/exercise-chapters";
import { ExerciseFilterDialog } from "./exercise-filter-dialog";
import {
  countActiveExerciseFilters,
  exerciseFilterHref,
  getExerciseSource,
  type ExerciseFilterItem,
  type ExerciseFilters,
} from "@/lib/content/exercise-filter-state";

type ExerciseFiltersProps = {
  filters: ExerciseFilters;
  items: ExerciseFilterItem[];
  exerciseCount: number;
};

/**
 * Barre de filtres de la bibliothèque d’exercices.
 *
 * Même disposition que les bibliothèques de cours et de concours : un bouton
 * qui ouvre le panneau, les filtres actifs en pastilles, un lien de
 * réinitialisation et le compte de résultats.
 */
export function ExerciseFiltersBar({ filters, items, exerciseCount }: ExerciseFiltersProps) {
  const chips = [
    ...filters.sources.map((sourceId) => ({
      key: `source-${sourceId}`,
      label: getExerciseSource(sourceId)?.name ?? sourceId,
      href: exerciseFilterHref({
        ...filters,
        sources: filters.sources.filter((id) => id !== sourceId),
      }),
    })),
    ...filters.subjects.map((subject) => ({
      key: `subject-${subject}`,
      label: subject,
      href: exerciseFilterHref({
        ...filters,
        subjects: filters.subjects.filter((item) => item !== subject),
      }),
    })),
    ...filters.levels.map((level) => ({
      key: `level-${level}`,
      label: level,
      href: exerciseFilterHref({
        ...filters,
        levels: filters.levels.filter((item) => item !== level),
      }),
    })),
    ...filters.chapters.map((chapterId) => ({
      key: `chapter-${chapterId}`,
      label: getExerciseChapter(chapterId)?.shortLabel ?? chapterId,
      href: exerciseFilterHref({
        ...filters,
        chapters: filters.chapters.filter((item) => item !== chapterId),
      }),
    })),
  ];

  const hasFilters = countActiveExerciseFilters(filters) > 0;

  return (
    <div className="paper-toolbar-wrap sticky-toolbar">
      <div className="paper-toolbar">
        <div className="paper-toolbar-main">
          <ExerciseFilterDialog items={items} initialFilters={filters} />

          <div className="paper-active-filters" role="group" aria-label="Filtres actifs">
            {chips.length === 0 ? (
              <span className="paper-toolbar-hint">Toutes les sources</span>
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
            <Link className="filter-reset" href="/exercices">
              Tout effacer
            </Link>
          ) : null}

          <span className="library-count">
            <strong>{exerciseCount}</strong> fiche{exerciseCount === 1 ? "" : "s"}
          </span>
        </div>
      </div>
    </div>
  );
}
