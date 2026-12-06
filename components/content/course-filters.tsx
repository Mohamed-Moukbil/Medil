import Link from "next/link";
import { Icon } from "@/components/icons";
import {
  COURSE_LEVELS,
  COURSE_SUBJECTS,
  courseFacetCounts,
  courseFacetHref,
  courseFilterHref,
  getCourseSource,
  type CourseFilters,
} from "@/lib/content/course-library";

type CourseFiltersProps = {
  filters: CourseFilters;
  chapterCount: number;
};

export function CourseFiltersBar({ filters, chapterCount }: CourseFiltersProps) {
  const activeSource = filters.source ? getCourseSource(filters.source) : null;
  const { bySubject, byLevel } = courseFacetCounts(filters);
  const subjectCount = (subject: (typeof COURSE_SUBJECTS)[number]) =>
    bySubject.find((entry) => entry.subject === subject)?.count ?? 0;
  const levelCount = (level: (typeof COURSE_LEVELS)[number]) =>
    byLevel.find((entry) => entry.level === level)?.count ?? 0;

  return (
    <div className="library-toolbar sticky-toolbar course-toolbar">
      <div className="filter-groups">
        <div className="filter-group">
          <span className="filter-cluster-label">Matière</span>
          <Link
            className={`filter-pill ${!filters.subject ? "is-active" : ""}`}
            href={courseFacetHref(filters, { subject: null })}
          >
            Toutes
          </Link>
          {COURSE_SUBJECTS.map((subject) => (
            <Link
              key={subject}
              className={`filter-pill ${filters.subject === subject ? "is-active" : ""}`}
              href={courseFacetHref(filters, { subject })}
            >
              {subject}
              <span className="filter-pill-count">{subjectCount(subject)}</span>
            </Link>
          ))}
        </div>

        <span className="filter-separator" />

        <div className="filter-group">
          <span className="filter-cluster-label">Niveau</span>
          <Link
            className={`filter-pill ${!filters.level ? "is-active" : ""}`}
            href={courseFacetHref(filters, { level: null })}
          >
            Tous
          </Link>
          {COURSE_LEVELS.map((level) => (
            <Link
              key={level}
              className={`filter-pill ${filters.level === level ? "is-active" : ""}`}
              href={courseFacetHref(filters, { level })}
            >
              {level}
              <span className="filter-pill-count">{levelCount(level)}</span>
            </Link>
          ))}
        </div>

        {activeSource ? (
          <>
            <span className="filter-separator" />
            <Link
              className="filter-pill filter-pill--source"
              href={courseFilterHref({ ...filters, source: null })}
              aria-label={`Retirer le filtre ${activeSource.name}`}
            >
              <span className="filter-source-dot" aria-hidden="true" />
              {activeSource.name}
              <Icon name="close" />
            </Link>
          </>
        ) : null}
      </div>

      <div className="library-count">
        <strong>{chapterCount}</strong> chapitres <span className="count-dot" /> PDF des professeurs
      </div>
    </div>
  );
}
