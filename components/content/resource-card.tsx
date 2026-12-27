import type { IconName } from "@/components/icons";
import { Icon } from "@/components/icons";
import {
  formatLevelLabel,
  getResourceCategory,
  type ResourceCategoryId,
} from "@/lib/content/resource-filter-state";
import { getResourceIcon } from "@/lib/content/resource-icons";
import type { Resource } from "@/lib/content/resource-library";

const CATEGORY_ICONS: Record<ResourceCategoryId, IconName> = {
  fiches: "book",
  formulaires: "file",
  methodes: "target",
  outils: "settings",
  liens: "link",
};

/**
 * Carte d’une ressource externe.
 *
 * Toute la carte est cliquable via le lien du titre étiré sur l’article ; le
 * lien s’ouvre dans un nouvel onglet avec `rel="noopener noreferrer"`.
 */
export function ResourceCard({ resource }: { resource: Resource }) {
  const category =
    getResourceCategory(resource.category) ?? {
      id: resource.category,
      label: resource.category,
      description: "",
      tone: "lime" as const,
    };
  const icon = getResourceIcon(resource.domain);

  return (
    <article
      id={`resource-${resource.id}`}
      className={`resource-card reveal resource-card--${category.tone}`}
      data-resource-id={resource.id}
      data-category={resource.category}
    >
      <div className="resource-card-top">
        <span
          className={`resource-card-mark resource-card-mark--${category.tone}${
            icon ? " resource-card-mark--icon" : ""
          }`}
          aria-hidden="true"
        >
          {icon ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={icon} alt="" decoding="async" />
          ) : (
            <Icon name={CATEGORY_ICONS[resource.category]} />
          )}
        </span>
        <span className="resource-card-category">{category.label}</span>
        {resource.featured ? (
          <span className="resource-card-featured">
            <Icon name="sparkles" /> Sélection
          </span>
        ) : null}
      </div>

      <h3>
        <a
          className="resource-card-link"
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {resource.title}
          <Icon name="arrowUpRight" />
        </a>
      </h3>

      <p>{resource.description}</p>

      <ul className="resource-card-tags" aria-label="Mots-clés">
        {resource.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="resource-card-foot">
        <span className="resource-domain">
          {icon ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="resource-domain-icon" src={icon} alt="" decoding="async" />
          ) : (
            <Icon name="link" />
          )}
          {resource.domain}
        </span>
        <span className="resource-card-meta">
          {resource.subjects.join(" · ")} <span aria-hidden="true">—</span>{" "}
          {formatLevelLabel(resource.levels)}
        </span>
      </div>
    </article>
  );
}
