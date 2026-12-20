import Link from "next/link";
import type { Metadata } from "next";
import { searchContent } from "@/lib/content/public";
import { Icon, type IconName } from "@/components/icons";
import { buildMetadata } from "@/lib/seo";
import type { SearchResultType } from "@/lib/content/types";
import { STATIC_SEARCH_COUNTS } from "@/lib/content/search-index";
import {
  POPULAR_SEARCH_QUERIES,
  SEARCH_RESULT_META,
  groupSearchResults,
  isSearchResultType,
  searchResultHref,
} from "@/lib/search/result-meta";

export const metadata: Metadata = buildMetadata({
  title: "Recherche",
  description:
    "Cherche un cours, un exercice corrigé, un problème, un livre, un sujet de concours, une école ou une ressource dans tout MEDIL.",
  path: "/recherche",
  noindex: true,
});

type PageSearchParams = Promise<{
  q?: string | string[];
  type?: string | string[];
}>;

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function searchHref(query: string, type?: SearchResultType) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (type) params.set("type", type);
  const search = params.toString();
  return search ? `/recherche?${search}` : "/recherche";
}

const QUICK_LINKS: Array<{
  href: string;
  icon: IconName;
  title: string;
  text: string;
}> = [
  {
    href: "/cours",
    icon: "book",
    title: "Cours et chapitres",
    text: `${STATIC_SEARCH_COUNTS.chapter} chapitres détaillés et les cours des filières scientifiques.`,
  },
  {
    href: "/exercices",
    icon: "target",
    title: "Exercices corrigés",
    text: "Des exercices classés par matière, niveau et difficulté, avec corrigés pas à pas.",
  },
  {
    href: "/problemes",
    icon: "lightbulb",
    title: "Problèmes",
    text: `${STATIC_SEARCH_COUNTS.problem} problèmes de maths MPSI / MP2I d’Alain Troesch, corrigés en PDF.`,
  },
  {
    href: "/concours",
    icon: "file",
    title: "Sujets de concours",
    text: "Annales X/ENS, Mines-Ponts, Centrale, CCINP et e3a, avec corrigés quand ils existent.",
  },
  {
    href: "/bibliotheque",
    icon: "book",
    title: "Bibliothèque",
    text: `${STATIC_SEARCH_COUNTS.book} livres à lire ou télécharger, classés par matière et filière.`,
  },
  {
    href: "/ressources",
    icon: "link",
    title: "Ressources",
    text: `${STATIC_SEARCH_COUNTS.resource} ressources et liens vérifiés pour travailler en ligne.`,
  },
  {
    href: "/ecoles",
    icon: "building",
    title: "Écoles et concours",
    text: `${STATIC_SEARCH_COUNTS.ecole} écoles et ${STATIC_SEARCH_COUNTS.concours} concours présentés avec leurs épreuves.`,
  },
  {
    href: "/forum",
    icon: "forum",
    title: "Forum",
    text: "Questions, méthodes et entraide entre élèves de prépa.",
  },
];

export default async function SearchPage({ searchParams }: { searchParams: PageSearchParams }) {
  const params = await searchParams;
  const query = firstValue(params.q)?.trim() ?? "";
  const requestedType = firstValue(params.type);
  const activeType = isSearchResultType(requestedType) ? requestedType : null;

  const allResults = query.length >= 2 ? await searchContent(query) : [];
  const grouped = groupSearchResults(allResults);
  const visibleGroups = activeType
    ? grouped.filter((group) => group.type === activeType)
    : grouped;
  const activeCount = activeType
    ? (grouped.find((group) => group.type === activeType)?.results.length ?? 0)
    : allResults.length;
  const activeMeta = activeType ? SEARCH_RESULT_META[activeType] : null;

  return (
    <>
      <section className="page-hero page-hero--search">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Recherche
            </p>
            <h1>
              Tout MEDIL,
              <br />
              <span className="serif-italic">en une recherche.</span>
            </h1>
            <p className="page-hero-description">
              Cours, chapitres, exercices, problèmes, sujets de concours, livres, écoles
              et ressources : un seul champ pour trouver le bon contenu sans passer par
              les menus.
            </p>
            <form
              className="page-hero-search"
              action="/recherche"
              method="get"
              role="search"
              aria-label="Rechercher dans tout MEDIL"
            >
              <span aria-hidden="true">
                <Icon name="search" />
              </span>
              <label className="sr-only" htmlFor="search-page-input">
                Rechercher dans tout MEDIL
              </label>
              <input
                id="search-page-input"
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Cours, exercice, problème, livre, concours…"
                autoComplete="off"
              />
              <button className="page-hero-search-submit" type="submit">
                Chercher <Icon name="arrowRight" />
              </button>
            </form>
            <div className="search-page-popular" aria-label="Recherches populaires">
              <span>Essayez :</span>
              {POPULAR_SEARCH_QUERIES.map((term) => (
                <Link key={term} href={searchHref(term)}>
                  {term}
                </Link>
              ))}
            </div>
            <div className="page-hero-deco page-hero-deco--sigma" aria-hidden="true">
              ⌕
            </div>
          </div>
        </div>
      </section>

      <section className="section search-page">
        <div className="container">
          {query.length < 2 ? (
            <>
              <div className="search-page-intro">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" />
                    Parcourir
                  </p>
                  <h2>Que cherches-tu ?</h2>
                </div>
                <p>
                  Tape au moins deux caractères dans la recherche, ou ouvre directement un
                  rayon ci-dessous.
                </p>
              </div>
              <div className="search-page-shortcuts">
                {QUICK_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} className="search-shortcut-card">
                    <span className="search-shortcut-icon" aria-hidden="true">
                      <Icon name={link.icon} />
                    </span>
                    <span className="search-shortcut-copy">
                      <strong>{link.title}</strong>
                      <span>{link.text}</span>
                    </span>
                    <Icon name="arrowUpRight" />
                  </Link>
                ))}
              </div>
            </>
          ) : allResults.length === 0 ? (
            <div className="empty-state search-page-empty">
              <span className="empty-icon">
                <Icon name="search" />
              </span>
              <h3>Aucun résultat pour « {query} ».</h3>
              <p>
                Essaie un mot-clé plus court ou une autre orthographe, puis relance la
                recherche. Les accents et les majuscules ne sont pas un problème.
              </p>
              <Link className="btn btn--dark" href="/cours">
                Parcourir les cours <Icon name="arrowRight" />
              </Link>
            </div>
          ) : (
            <>
              <div className="search-page-summary">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" />
                    Résultats
                  </p>
                  <h2>« {query} »</h2>
                </div>
                <p className="search-page-total" role="status">
                  <strong>{activeCount}</strong> résultat{activeCount === 1 ? "" : "s"}
                  {activeMeta ? ` · ${activeMeta.label}` : ""}
                </p>
              </div>

              <nav className="search-type-tabs" aria-label="Filtrer les résultats par type">
                <Link
                  href={searchHref(query)}
                  className={`search-type-tab${!activeType ? " is-active" : ""}`}
                  aria-current={!activeType ? "page" : undefined}
                >
                  Tout <span>{allResults.length}</span>
                </Link>
                {grouped.map((group) => (
                  <Link
                    key={group.type}
                    href={searchHref(query, group.type)}
                    className={`search-type-tab${activeType === group.type ? " is-active" : ""}`}
                    aria-current={activeType === group.type ? "page" : undefined}
                  >
                    <Icon name={group.meta.icon} />
                    {group.meta.label} <span>{group.results.length}</span>
                  </Link>
                ))}
              </nav>

              {visibleGroups.length === 0 ? (
                <div className="empty-state search-page-empty">
                  <span className="empty-icon">
                    <Icon name={activeMeta?.icon ?? "search"} />
                  </span>
                  <h3>
                    Aucun résultat {activeMeta ? activeMeta.label.toLowerCase() : ""} pour «{" "}
                    {query} ».
                  </h3>
                  <p>D’autres types de contenus correspondent peut-être à cette recherche.</p>
                  <Link className="btn btn--dark" href={searchHref(query)}>
                    Voir tous les {allResults.length} résultats <Icon name="arrowRight" />
                  </Link>
                </div>
              ) : (
                <div className="search-results-groups">
                  {visibleGroups.map((group) => {
                    const headingId = `search-group-${group.type}`;
                    return (
                      <section
                        key={group.type}
                        className="search-results-group"
                        aria-labelledby={headingId}
                      >
                        <div className="search-results-group-head">
                          <span
                            className={`search-group-icon search-group-icon--${group.type}`}
                            aria-hidden="true"
                          >
                            <Icon name={group.meta.icon} />
                          </span>
                          <h2 id={headingId}>{group.meta.label}</h2>
                          <span className="search-group-count">{group.results.length}</span>
                        </div>
                        <div className="search-results-list">
                          {group.results.map((result) => (
                            <Link
                              key={`${result.type}-${result.id}`}
                              href={searchResultHref(result.type, result.id)}
                              className="search-result-card"
                            >
                              <span
                                className={`search-result-card-icon search-result-card-icon--${result.type}`}
                                aria-hidden="true"
                              >
                                <Icon name={group.meta.icon} />
                              </span>
                              <span className="search-result-card-copy">
                                <strong>{result.title}</strong>
                                {result.meta ? <span>{result.meta}</span> : null}
                              </span>
                              <span className="search-result-card-arrow" aria-hidden="true">
                                <Icon name="arrowUpRight" />
                              </span>
                            </Link>
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </div>
              )}

              <p className="search-page-note">
                <Icon name="lightbulb" />
                La recherche couvre les cours, chapitres, exercices, problèmes, sujets et
                concours, écoles, livres, ressources et discussions du forum.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
