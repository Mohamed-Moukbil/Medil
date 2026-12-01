import Link from "next/link";
import { LEVEL_GROUPS, SUBJECTS, type Level, type Subject } from "@/lib/content/taxonomy";

type LibraryFiltersProps = {
  basePath: string;
  subject?: Subject;
  level?: Level;
};

function buildHref(basePath: string, subject?: Subject, level?: Level) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (level) params.set("level", level);
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

/**
 * Subject + level pills shared by /cours and /exercices.
 *
 * Levels are grouped by year (sup / spé) because the flat list now spans
 * MPSI, MP2I, PCSI, MP, MPI, PC, PSI and their classes étoile.
 */
export function LibraryFilters({ basePath, subject, level }: LibraryFiltersProps) {
  return (
    <div className="filter-groups">
      <div className="filter-group">
        <Link className={`filter-pill ${!subject ? "is-active" : ""}`} href={buildHref(basePath, undefined, level)}>
          Tous
        </Link>
        {SUBJECTS.map((item) => (
          <Link
            key={item}
            className={`filter-pill ${subject === item ? "is-active" : ""}`}
            href={buildHref(basePath, item, level)}
          >
            {item}
          </Link>
        ))}
      </div>
      <span className="filter-separator" />
      <div className="filter-group filter-group--levels">
        <Link className={`filter-pill ${!level ? "is-active" : ""}`} href={buildHref(basePath, subject)}>
          Tous niveaux
        </Link>
        {LEVEL_GROUPS.map((group) => (
          <span className="filter-cluster" key={group.label}>
            <span className="filter-cluster-label">{group.label}</span>
            {group.levels.map((item) => (
              <Link
                key={item}
                className={`filter-pill ${level === item ? "is-active" : ""}`}
                href={buildHref(basePath, subject, item)}
              >
                {item}
              </Link>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
