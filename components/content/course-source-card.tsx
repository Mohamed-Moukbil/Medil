import { Icon } from "@/components/icons";
import {
  countSourceContent,
  type CourseFilters,
  type CourseSource,
} from "@/lib/content/course-library";
import type { CourseFilterItem } from "@/lib/content/course-filter-state";
import type { CourseFilterSource } from "./course-filter-dialog";
import { CourseSourceFilterTrigger } from "./course-source-filter-trigger";

type CourseSourceCardProps = {
  source: CourseSource;
  filters: CourseFilters;
  filterItems: CourseFilterItem[];
  filterSources: CourseFilterSource[];
};

/**
 * Carte de source interactive.
 *
 * Un clic n’ouvre plus directement le cours : il ouvre le panneau de filtres
 * avec la source verrouillée sur celle de la carte, pour choisir la filière et
 * la matière avant d’afficher les chapitres. Le contenu reste rendu côté serveur.
 */
export function CourseSourceCard({
  source,
  filters,
  filterItems,
  filterSources,
}: CourseSourceCardProps) {
  const active = filters.sources.includes(source.id);
  const { chapters } = countSourceContent(source);
  const status = source.status === "soon" ? "Bientôt" : active ? "Sélectionné" : "Disponible";
  const initialFilters: CourseFilters = {
    sources: [source.id],
    subjects: filters.subjects.filter((subject) => source.subjects.includes(subject)),
    levels: filters.levels.filter((level) => source.levels.includes(level)),
    q: "",
  };

  return (
    <CourseSourceFilterTrigger
      className={`course-source-card course-source-card--${source.tone}${
        active ? " is-active" : ""
      }`}
      label={`Filtrer les cours de ${source.name}`}
      initialFilters={initialFilters}
      items={filterItems}
      sources={filterSources}
      title={`Filtrer les cours · ${source.name}`}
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
        <Icon name="funnel" />
      </span>
    </CourseSourceFilterTrigger>
  );
}
