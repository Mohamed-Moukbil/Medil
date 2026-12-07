import Link from "next/link";
import { Icon } from "@/components/icons";
import { CourseFilterDialog, type CourseFilterSource } from "./course-filter-dialog";
import {
  COURSE_SOURCES,
  countActiveCourseFilters,
  courseFilterHref,
  getCourseFilterItems,
  getCourseSource,
  type CourseFilters,
} from "@/lib/content/course-library";

type CourseFiltersProps = {
  filters: CourseFilters;
  chapterCount: number;
};

/**
 * Barre de filtres de la bibliothèque de cours.
 *
 * Même disposition que la banque de concours : un bouton qui ouvre le panneau,
 * les filtres actifs en pastilles, un lien de réinitialisation et le compte de
 * résultats. Le panneau est le seul morceau client.
 */
export function CourseFiltersBar({ filters, chapterCount }: CourseFiltersProps) {
  const items = getCourseFilterItems();
  const sources: CourseFilterSource[] = COURSE_SOURCES.map((source) => ({
    id: source.id,
    name: source.name,
    logo: source.logo,
    mark: source.mark,
    tone: source.tone,
  }));

  const chips = [
    ...filters.sources.map((sourceId) => ({
      key: `source-${sourceId}`,
      label: getCourseSource(sourceId)?.name ?? sourceId,
      href: courseFilterHref({
        ...filters,
        sources: filters.sources.filter((id) => id !== sourceId),
      }),
    })),
    ...filters.subjects.map((subject) => ({
      key: `subject-${subject}`,
      label: subject,
      href: courseFilterHref({
        ...filters,
        subjects: filters.subjects.filter((item) => item !== subject),
      }),
    })),
    ...filters.levels.map((level) => ({
      key: `level-${level}`,
      label: level,
      href: courseFilterHref({
        ...filters,
        levels: filters.levels.filter((item) => item !== level),
      }),
    })),
  ];

  const hasFilters = countActiveCourseFilters(filters) > 0;

  return (
    <div className="paper-toolbar-wrap sticky-toolbar">
      <div className="paper-toolbar">
        <div className="paper-toolbar-main">
          <CourseFilterDialog items={items} sources={sources} initialFilters={filters} />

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
            <Link className="filter-reset" href="/cours">
              Tout effacer
            </Link>
          ) : null}

          <span className="library-count">
            <strong>{chapterCount}</strong> chapitre{chapterCount === 1 ? "" : "s"}
          </span>
        </div>
      </div>
    </div>
  );
}
