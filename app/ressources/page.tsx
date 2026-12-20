import Link from "next/link";
import type { Metadata } from "next";
import type { IconName } from "@/components/icons";
import { Icon } from "@/components/icons";
import { ResourceCard } from "@/components/content/resource-card";
import { ResourceFiltersBar } from "@/components/content/resource-filters";
import {
  RESOURCE_LEVELS,
  RESOURCE_SUBJECTS,
  countActiveResourceFilters,
  parseResourceFilters,
  resourceFilterHref,
  type ResourceCategoryId,
} from "@/lib/content/resource-filter-state";
import {
  RESOURCE_COUNT,
  countResourcesByCategory,
  getFilteredResources,
  getResourceFilterItems,
  groupResourcesByCategory,
} from "@/lib/content/resource-library";
import { buildMetadata } from "@/lib/seo";

const CATEGORY_ICONS: Record<ResourceCategoryId, IconName> = {
  fiches: "book",
  formulaires: "file",
  methodes: "target",
  outils: "settings",
  liens: "link",
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const filters = parseResourceFilters(params);
  const noindex = countActiveResourceFilters(filters) > 0;

  return buildMetadata({
    title: "Ressources de prépa : fiches, formulaires, méthodes et liens utiles",
    description:
      "La bibliothèque de ressources Medil pour les prépas scientifiques : fiches et cours, formulaires, méthodes, outils numériques et liens utiles en maths, physique et informatique, pour toutes les filières de MPSI à PSI.",
    path: "/ressources",
    noindex,
  });
}

export default async function RessourcesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters = parseResourceFilters(params);
  const allItems = getResourceFilterItems();
  const filteredResources = getFilteredResources(filters);
  const groups = groupResourcesByCategory(filteredResources);
  const categoryCounts = countResourcesByCategory();
  const linksCount =
    categoryCounts.find((entry) => entry.category.id === "liens")?.count ?? 0;

  return (
    <>
      <section className="page-hero page-hero--resources">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Ressources · Sup → Spé
            </p>
            <h1>
              Tout ce qu’il faut
              <br />
              <span className="serif-italic">sous la main.</span>
            </h1>
            <p className="page-hero-description">
              Fiches, formulaires, méthodes et outils sélectionnés pour les prépas
              scientifiques. Trois matières, toutes les filières, et un rayon « Liens
              utiles » pour trouver le bon portail en un clic.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="grid" /> {RESOURCE_COUNT} ressources
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> {RESOURCE_SUBJECTS.length} matières ·{" "}
                {RESOURCE_LEVELS.length} filières
              </span>
              <span className="hero-meta-pill">
                <Icon name="link" /> {linksCount} liens utiles
              </span>
              <span className="hero-meta-pill">
                <Icon name="book" /> Livres dans la bibliothèque
              </span>
            </div>
            <div className="page-hero-deco page-hero-deco--sigma" aria-hidden="true">
              ∑
            </div>
            <div className="page-hero-deco page-hero-deco--stars" aria-hidden="true">
              ★<br />★<br />★
            </div>
          </div>
        </div>
      </section>

      <section className="section resources-library" id="ressources">
        <div className="container">
          <div className="resource-shelves-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Les rayons
              </p>
              <h2>Choisis ton point de départ.</h2>
            </div>
            <p>
              Cinq rayons pour aller droit au but. Clique sur un rayon pour le filtrer, ou
              combine les filtres dans le panneau pour croiser matière et filière.
            </p>
          </div>

          <div className="resource-shelf-grid" aria-label="Rayons de ressources">
            {categoryCounts.map(({ category, count }) => {
              const active = filters.categories.includes(category.id);
              const onlyThis = active && filters.categories.length === 1;
              return (
                <Link
                  key={category.id}
                  className={`resource-shelf-card resource-shelf-card--${category.tone} ${
                    active ? "is-active" : ""
                  }`}
                  href={resourceFilterHref({
                    ...filters,
                    categories: onlyThis ? [] : [category.id],
                  })}
                  aria-pressed={active}
                >
                  <span className="resource-shelf-top">
                    <span className="resource-shelf-icon" aria-hidden="true">
                      <Icon name={CATEGORY_ICONS[category.id]} />
                    </span>
                    <span className="resource-shelf-count">{count}</span>
                  </span>
                  <strong>{category.label}</strong>
                  <small>{category.description}</small>
                </Link>
              );
            })}
          </div>

          <ResourceFiltersBar
            filters={filters}
            items={allItems}
            resourceCount={filteredResources.length}
          />

          {groups.length === 0 ? (
            <div className="empty-state resource-empty">
              <span className="empty-icon">
                <Icon name="search" />
              </span>
              <h3>Aucune ressource ne correspond.</h3>
              <p>
                Essaie un autre rayon, une autre matière ou une autre filière — ou efface
                les filtres pour revoir toute la sélection.
              </p>
              <Link className="btn btn--dark" href="/ressources">
                Réinitialiser les filtres <Icon name="arrowRight" />
              </Link>
            </div>
          ) : (
            <div className="resource-groups">
              {groups.map(({ category, resources }) => (
                <section
                  key={category.id}
                  className="resource-group"
                  aria-labelledby={`resource-group-${category.id}`}
                >
                  <div className="resource-group-head">
                    <span
                      className={`resource-group-icon resource-group-icon--${category.tone}`}
                      aria-hidden="true"
                    >
                      <Icon name={CATEGORY_ICONS[category.id]} />
                    </span>
                    <div className="resource-group-copy">
                      <p className="eyebrow">
                        <span className="eyebrow-dot" />
                        {resources.length} ressource{resources.length === 1 ? "" : "s"}
                      </p>
                      <h2 id={`resource-group-${category.id}`}>{category.label}</h2>
                      <p>{category.description}</p>
                    </div>
                    {!filters.categories.includes(category.id) ? (
                      <Link
                        className="resource-group-filter"
                        href={resourceFilterHref({
                          ...filters,
                          categories: [category.id],
                        })}
                      >
                        Voir ce rayon <Icon name="arrowRight" />
                      </Link>
                    ) : null}
                  </div>
                  <div className="resource-grid">
                    {resources.map((resource) => (
                      <ResourceCard key={resource.id} resource={resource} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          <div className="resources-footer reveal">
            <div className="resources-footer-icon" aria-hidden="true">
              <Icon name="book" />
            </div>
            <div className="resources-footer-copy">
              <h3>Envie de livres entiers ?</h3>
              <p>
                La bibliothèque Medil rassemble les cours, recueils d’exercices et oraux
                disponibles en PDF et DjVu, à lire en ligne ou à télécharger.
              </p>
            </div>
            <div className="resources-footer-actions">
              <Link className="btn btn--dark" href="/bibliotheque">
                Ouvrir la bibliothèque <Icon name="book" />
              </Link>
              <Link className="btn btn--outline" href="/forum">
                Proposer une ressource <Icon name="arrowUpRight" />
              </Link>
            </div>
          </div>

          <p className="resources-disclaimer">
            <Icon name="link" />
            Les ressources s’ouvrent sur leur site d’origine, dans un nouvel onglet. Les
            programmes et les liens externes peuvent évoluer côté éditeurs.
          </p>
        </div>
      </section>
    </>
  );
}
