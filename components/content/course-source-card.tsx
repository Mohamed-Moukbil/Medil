import Link from "next/link";
import { Icon } from "@/components/icons";
import {
  countSourceContent,
  getCourseSourceCoursePath,
  type CourseFilters,
  type CourseSource,
} from "@/lib/content/course-library";

type CourseSourceCardProps = {
  source: CourseSource;
  filters: CourseFilters;
};

/**
 * Carte de lien vers le cours d’une source.
 *
 * Chaque source de cours est une page dédiée (`/cours/louis-le-grand`,
 * `/cours/henri-iv`, `/cours/maths-mpsi-mp2i`) : la carte mène donc directement
 * au cours, tout en signalant la source déjà sélectionnée dans les filtres.
 */
export function CourseSourceCard({ source, filters }: CourseSourceCardProps) {
  const courseHref = getCourseSourceCoursePath(source.id);
  const active = filters.sources.includes(source.id);
  const { chapters } = countSourceContent(source);
  const status = source.status === "soon" ? "Bientôt" : active ? "Sélectionné" : "Disponible";

  return (
    <Link
      href={courseHref}
      className={`course-source-card course-source-card--${source.tone}${active ? " is-active" : ""}`}
      aria-current={active ? "true" : undefined}
      aria-label={`Voir le cours de ${source.name}`}
    >
      <span className="course-source-card-top">
        <span
          className={`course-source-mark course-source-mark--${source.tone}${
            source.logo ? " course-source-mark--logo" : ""
          }`}
          aria-hidden="true"
        >
          {source.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={source.logo} alt="" decoding="async" />
          ) : (
            source.mark
          )}
        </span>
        <span
          className={`course-source-tag${active ? " is-active" : ""}${
            source.status === "soon" ? " is-soon" : ""
          }`}
        >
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
        <span className="course-source-badge">{source.levelLabel}</span>
        <span className="course-source-badge course-source-badge--soft">
          {source.subjects.join(" · ")}
        </span>
      </span>

      <span className="course-source-foot">
        <span>
          {source.status === "soon"
            ? "En préparation"
            : `${chapters} chapitre${chapters === 1 ? "" : "s"}`}
        </span>
        <Icon name={active ? "check" : "arrowUpRight"} />
      </span>
    </Link>
  );
}
