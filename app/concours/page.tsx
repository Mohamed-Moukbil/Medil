import Link from "next/link";
import type { Metadata } from "next";
import { getPapers } from "@/lib/content/public";
import { Icon } from "@/components/icons";
import { PaperCard } from "@/components/content/paper-card";
import { PaperFilterDialog } from "@/components/content/paper-filter-dialog";
import { PaperQuickFilters } from "@/components/content/paper-quick-filters";
import { PracticeParcours } from "@/components/content/practice-parcours";
import { PAPER_SCHOOLS, getPaperSchoolMonoLogo } from "@/lib/content/schools";
import { CONCOURS_PAGES } from "@/lib/content/concours-pages";
import { PAPER_TRACKS, SUBJECTS } from "@/lib/content/taxonomy";
import { PAPER_PAGE_SIZE, clampPage, pageCount, paginationRange } from "@/lib/content/pagination";
import {
  countActivePaperFilters,
  filterPaperItems,
  hasActivePaperFilters,
  paperFilterHref,
  parsePaperFilters,
  toPaperFilterItem,
  type PaperFilterState,
} from "@/lib/content/paper-filters";
import { buildMetadata } from "@/lib/seo";

type PageSearchParams = Promise<Record<string, string | string[] | undefined>>;

const CONCOURS_HERO_DECO = ["X/ENS", "CCINP", "Mines-Ponts"] as const;

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function FilterHiddenInputs({ filters }: { filters: PaperFilterState }) {
  return (
    <>
      {filters.schools.length > 0 ? (
        <input type="hidden" name="school" value={filters.schools.join(",")} />
      ) : null}
      {filters.subjects.length > 0 ? (
        <input type="hidden" name="subject" value={filters.subjects.join(",")} />
      ) : null}
      {filters.tracks.length > 0 ? (
        <input type="hidden" name="track" value={filters.tracks.join(",")} />
      ) : null}
      {filters.years.length > 0 ? (
        <input type="hidden" name="year" value={filters.years.join(",")} />
      ) : null}
      {filters.corrected ? <input type="hidden" name="corrected" value="1" /> : null}
    </>
  );
}

function yearRangeLabel(years: number[]) {
  if (years.length === 0) return "toutes sessions";
  if (years.length === 1) return String(years[0]);
  return `${Math.min(...years)} — ${Math.max(...years)}`;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: PageSearchParams;
}): Promise<Metadata> {
  const params = await searchParams;
  const filters = parsePaperFilters(params, {
    schools: PAPER_SCHOOLS,
    subjects: SUBJECTS,
    tracks: PAPER_TRACKS,
  });
  const pageNumber = Number.parseInt(firstValue(params.page) ?? "1", 10) || 1;
  const noindex = hasActivePaperFilters(filters) || pageNumber > 1;

  return buildMetadata({
    title: "Annales de concours : CCINP, Centrale, Mines-Ponts, X/ENS",
    description:
      "Les sujets officiels des concours MP, MPI, PC et PSI, classés par école, matière, filière et session. Sujets et corrigés à télécharger.",
    path: "/concours",
    noindex,
  });
}

export default async function PapersPage({ searchParams }: { searchParams: PageSearchParams }) {
  const params = await searchParams;

  // Toute la banque est chargée une fois : elle sert au rendu, aux compteurs
  // du panneau de filtres, à l’accès rapide et à la liste des années.
  const allPapers = await getPapers();
  const allItems = allPapers.map(toPaperFilterItem);
  const availableYears = [...new Set(allItems.map((item) => item.year))].sort((a, b) => b - a);
  const allCorrectionCount = allItems.filter((item) => item.correction).length;
  const paperCountsByTrack = allPapers.reduce<Record<string, number>>((counts, paper) => {
    if (!paper.track) return counts;
    const track = paper.track.replace(/\*+$/, "");
    counts[track] = (counts[track] ?? 0) + 1;
    return counts;
  }, {});

  const filters = parsePaperFilters(params, {
    schools: PAPER_SCHOOLS,
    subjects: SUBJECTS,
    tracks: PAPER_TRACKS,
    years: availableYears,
  });

  const filteredItems = filterPaperItems(allItems, filters);
  const filteredIds = new Set(filteredItems.map((item) => item.id));
  const filteredPapers = allPapers.filter((paper) => filteredIds.has(paper.id));

  const correctionCount = filteredItems.filter((item) => item.correction).length;
  const activeFilterCount = countActivePaperFilters(filters);
  const hasFilters = activeFilterCount > 0;

  const filteredYearRange = yearRangeLabel(filters.years);
  const allYearRange = yearRangeLabel(availableYears);

  const totalPages = pageCount(filteredPapers.length, PAPER_PAGE_SIZE);
  const currentPage = clampPage(firstValue(params.page), totalPages);
  const pageStart = (currentPage - 1) * PAPER_PAGE_SIZE;
  const pagePapers = filteredPapers.slice(pageStart, pageStart + PAPER_PAGE_SIZE);

  const chips = [
    ...filters.schools.map((value) => ({
      key: `school-${value}`,
      label: value,
      href: paperFilterHref({ ...filters, schools: filters.schools.filter((item) => item !== value) }),
    })),
    ...filters.subjects.map((value) => ({
      key: `subject-${value}`,
      label: value,
      href: paperFilterHref({ ...filters, subjects: filters.subjects.filter((item) => item !== value) }),
    })),
    ...filters.tracks.map((value) => ({
      key: `track-${value}`,
      label: value,
      href: paperFilterHref({ ...filters, tracks: filters.tracks.filter((item) => item !== value) }),
    })),
    ...filters.years.map((value) => ({
      key: `year-${value}`,
      label: `Session ${value}`,
      href: paperFilterHref({ ...filters, years: filters.years.filter((item) => item !== value) }),
    })),
    ...(filters.corrected
      ? [
          {
            key: "corrected",
            label: "Avec corrigé",
            href: paperFilterHref({ ...filters, corrected: false }),
          },
        ]
      : []),
    ...(filters.q
      ? [
          {
            key: "q",
            label: `« ${filters.q} »`,
            href: paperFilterHref({ ...filters, q: "" }),
          },
        ]
      : []),
  ];

  return (
    <>
      <section className="page-hero page-hero--concours">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Banque de concours
            </p>
            <h1>
              De CCINP à l’X.
              <br />
              <span className="serif-italic">Sans perdre le fil.</span>
            </h1>
            <p className="page-hero-description">
              Les annales officielles des concours MP, MPI, PC et PSI, alignées sur les cours
              et les exercices Medil. Cherche un titre, un concours, une matière ou une session,
              puis ouvre le sujet et son corrigé.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="file" /> {allPapers.length} sujets
              </span>
              <span className="hero-meta-pill">
                <Icon name="checkCircle" /> {allCorrectionCount} corrigés
              </span>
              <span className="hero-meta-pill">
                <Icon name="calendar" /> Sessions {allYearRange}
              </span>
              <span className="hero-meta-pill">
                <Icon name="trophy" /> {PAPER_SCHOOLS.length} concours
              </span>
            </div>
            <form
              className="page-hero-search"
              action="/concours#sujets"
              method="get"
              role="search"
              aria-label="Rechercher dans la banque de concours"
            >
              <FilterHiddenInputs filters={filters} />
              <span aria-hidden="true">
                <Icon name="search" />
              </span>
              <label className="sr-only" htmlFor="concours-hero-search">
                Rechercher un sujet de concours
              </label>
              <input
                id="concours-hero-search"
                type="search"
                name="q"
                placeholder="École, matière, année, titre…"
                defaultValue={filters.q}
                autoComplete="off"
              />
              <button className="page-hero-search-submit" type="submit">
                Chercher <Icon name="arrowRight" />
              </button>
            </form>
            <div className="page-hero-deco page-hero-deco--exam" aria-hidden="true">
              {CONCOURS_HERO_DECO.map((school) => {
                const logo = getPaperSchoolMonoLogo(school);
                return (
                  <span key={school}>
                    {logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={logo} alt="" decoding="async" />
                    ) : (
                      school
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section practice-section concours-parcours-section">
        <div className="container">
          <PracticeParcours mode="concours" paperCounts={paperCountsByTrack} />
        </div>
      </section>

      <section className="section papers-section" id="sujets">
        <div className="container">
          <PaperQuickFilters
            items={allItems}
            filters={filters}
            schools={PAPER_SCHOOLS}
            subjects={SUBJECTS}
            tracks={PAPER_TRACKS}
            years={availableYears}
          />

          <div className="paper-toolbar-wrap sticky-toolbar">
            <div className="paper-toolbar paper-toolbar--concours">
              <div className="paper-toolbar-main">
                <PaperFilterDialog
                  items={allItems}
                  schools={PAPER_SCHOOLS}
                  subjects={SUBJECTS}
                  tracks={PAPER_TRACKS}
                  initialFilters={filters}
                />

                <form
                  className="paper-toolbar-search"
                  action="/concours#sujets"
                  method="get"
                  role="search"
                  aria-label="Rechercher un sujet dans la liste"
                >
                  <FilterHiddenInputs filters={filters} />
                  <Icon name="search" />
                  <label className="sr-only" htmlFor="concours-toolbar-search">
                    Rechercher un sujet
                  </label>
                  <input
                    id="concours-toolbar-search"
                    type="search"
                    name="q"
                    defaultValue={filters.q}
                    placeholder="Filtrer par titre, école, année…"
                    autoComplete="off"
                  />
                  {filters.q ? (
                    <Link
                      className="paper-toolbar-search-clear"
                      href={paperFilterHref({ ...filters, q: "" })}
                      aria-label={`Effacer la recherche « ${filters.q} »`}
                    >
                      <Icon name="close" />
                    </Link>
                  ) : null}
                  <button
                    className="paper-toolbar-search-submit"
                    type="submit"
                    aria-label="Lancer la recherche"
                  >
                    <Icon name="arrowRight" />
                  </button>
                </form>

                <span className="library-count" aria-live="polite">
                  <strong>{filteredPapers.length}</strong> sujet
                  {filteredPapers.length === 1 ? "" : "s"}
                </span>
              </div>

              <div className="paper-toolbar-sub">
                <div className="paper-active-filters" role="group" aria-label="Filtres actifs">
                  {chips.length === 0 ? (
                    <span className="paper-toolbar-hint">Aucun filtre actif</span>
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
                  <Link className="filter-reset" href="/concours#sujets">
                    Tout effacer
                  </Link>
                ) : null}
              </div>
            </div>
          </div>

          <div className="paper-results-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                {hasFilters ? "Résultats filtrés" : "Toute la banque"}
              </p>
              <h2 id="paper-results-title">
                {hasFilters ? "Les sujets qui correspondent." : "Les sujets de concours."}
              </h2>
            </div>
            <p className="paper-results-meta">
              <strong>{filteredPapers.length}</strong> sujet
              {filteredPapers.length === 1 ? "" : "s"} · {correctionCount} corrigé
              {correctionCount === 1 ? "" : "s"} · {filteredYearRange}
            </p>
          </div>

          {filteredPapers.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">
                <Icon name="search" />
              </span>
              <h3>Rien dans cette étagère.</h3>
              <p>Essaie un autre concours, une autre année, ou efface ta recherche.</p>
              <Link className="btn btn--dark" href="/concours#sujets">
                Réinitialiser les filtres
              </Link>
            </div>
          ) : (
            <>
              <div className="paper-grid" aria-labelledby="paper-results-title">
                {pagePapers.map((paper) => (
                  <PaperCard key={paper.id} paper={paper} />
                ))}
              </div>

              {totalPages > 1 ? (
                <div className="pagination-block">
                  <nav className="pagination" aria-label="Pagination des sujets">
                    {currentPage > 1 ? (
                      <Link
                        className="pagination-arrow"
                        href={paperFilterHref(filters, { page: currentPage - 1 })}
                        aria-label="Page précédente"
                        rel="prev"
                      >
                        <Icon name="arrowLeft" />
                      </Link>
                    ) : (
                      <span className="pagination-arrow is-disabled" aria-hidden="true">
                        <Icon name="arrowLeft" />
                      </span>
                    )}

                    {paginationRange(currentPage, totalPages).map((item, index) =>
                      item === "gap" ? (
                        <span className="pagination-gap" key={`gap-${index}`}>
                          …
                        </span>
                      ) : (
                        <Link
                          key={item}
                          className={`pagination-link ${item === currentPage ? "is-active" : ""}`}
                          href={paperFilterHref(filters, { page: item })}
                          aria-current={item === currentPage ? "page" : undefined}
                        >
                          {item}
                        </Link>
                      ),
                    )}

                    {currentPage < totalPages ? (
                      <Link
                        className="pagination-arrow"
                        href={paperFilterHref(filters, { page: currentPage + 1 })}
                        aria-label="Page suivante"
                        rel="next"
                      >
                        <Icon name="arrowRight" />
                      </Link>
                    ) : (
                      <span className="pagination-arrow is-disabled" aria-hidden="true">
                        <Icon name="arrowRight" />
                      </span>
                    )}
                  </nav>
                  <p className="pagination-summary">
                    Page {currentPage} sur {totalPages} · {filteredPapers.length} sujets
                  </p>
                </div>
              ) : null}
            </>
          )}

          <nav className="concours-guides" aria-labelledby="concours-guides-title">
            <div className="concours-guides-head">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> Comprendre les concours
                </p>
                <h2 id="concours-guides-title">Le bon concours, les bonnes épreuves.</h2>
              </div>
              <p>
                Un aperçu du style de chaque concours, des écoles qui recrutent et des
                épreuves à préparer.
              </p>
            </div>
            <div className="concours-guides-grid">
              {CONCOURS_PAGES.map((concours) => {
                const count = allPapers.filter(
                  (paper) => paper.school === concours.school,
                ).length;
                return (
                  <Link
                    className="concours-guide-card"
                    href={`/concours/${concours.slug}`}
                    key={concours.slug}
                  >
                    <span className="concours-guide-short">{concours.shortName}</span>
                    <strong>{concours.tagline}</strong>
                    <span className="concours-guide-meta">
                      {count} sujet{count === 1 ? "" : "s"} <Icon name="arrowUpRight" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="papers-aside reveal">
            <div className="papers-aside-art">
              <Icon name="file" />
            </div>
            <div>
              <h3>Une correction à signaler ?</h3>
              <p>
                Nos corrigés sont relus, mais une coquille reste toujours possible.
                Signale-la sur le forum : on corrige vite.
              </p>
            </div>
            <Link className="btn btn--outline" href="/forum">
              Signaler une coquille <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
