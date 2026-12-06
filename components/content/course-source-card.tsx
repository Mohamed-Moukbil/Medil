import Link from "next/link";
import { Icon } from "@/components/icons";
import {
  countSourceContent,
  courseSourceHref,
  type CourseFilters,
  type CourseSource,
} from "@/lib/content/course-library";

type CourseSourceCardProps = {
  source: CourseSource;
  filters: CourseFilters;
};

/**
 * Carte de sélection d’une source de cours.
 *
 * Cliquer sur une carte active la source ; recliquer dessus revient à toutes
 * les sources. La matière et le niveau sont conservés lorsqu’ils sont couverts
 * par la source choisie.
 */
export function CourseSourceCard({ source, filters }: CourseSourceCardProps) {
  const active = filters.source === source.id;
  const { chapters } = countSourceContent(source);
  const status = source.status === "soon" ? "Bientôt" : active ? "Sélectionné" : "Disponible";

  return (
    <Link
      href={courseSourceHref(filters, source.id)}
      className={`course-source-card course-source-card--${source.tone}${active ? " is-active" : ""}`}
      aria-current={active ? "true" : undefined}
      aria-label={
        active
          ? `Afficher toutes les sources de cours, ${source.name} sélectionné`
          : `Afficher les cours de ${source.name}`
      }
    >
      <span className="course-source-card-top">
        <span className={`course-source-mark course-source-mark--${source.tone}`} aria-hidden="true">
          {source.mark}
        </span>
        <span className={`course-source-tag${active ? " is-active" : ""}${source.status === "soon" ? " is-soon" : ""}`}>
          {status}
        </span>
      </span>

      <span className="course-source-body">
        <span className="course-source-kicker">{source.school}</span>
        <span className="course-source-name">{source.name}</span>
        <span className="course-source-teacher">{source.teacher}</span>
        <span className="course-source-description">{source.description}</span>
      </span>

      <span className="course-source-badges">
        <span className="course-source-badge">{source.levels.join(" · ")}</span>
        <span className="course-source-badge course-source-badge--soft">{source.subjects.join(" · ")}</span>
      </span>

      <span className="course-source-foot">
        <span>{source.status === "soon" ? "En préparation" : `${chapters} chapitres`}</span>
        <Icon name={active ? "check" : "arrowUpRight"} />
      </span>
    </Link>
  );
}
