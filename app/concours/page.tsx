import Link from "next/link";
import { getPapers } from "@/lib/content/public";
import { Icon } from "@/components/icons";
import { PaperCard } from "@/components/content/paper-card";
import { isSpeLevel, PAPER_TRACKS, SUBJECTS, type Subject, type SpeLevel } from "@/lib/content/taxonomy";
import { PAPER_PAGE_SIZE, clampPage, pageCount, paginationRange } from "@/lib/content/pagination";

const SCHOOLS = ["X/ENS", "Mines-Ponts", "Centrale", "CCINP", "e3a"];

function buildHref(
  params: {
    school?: string;
    subject?: string;
    track?: string;
    year?: number;
    q?: string;
    page?: number;
  },
  hash = "",
) {
  const search = new URLSearchParams();
  if (params.school) search.set("school", params.school);
  if (params.subject) search.set("subject", params.subject);
  if (params.track) search.set("track", params.track);
  if (params.year) search.set("year", String(params.year));
  if (params.q) search.set("q", params.q);
  if (params.page && params.page > 1) search.set("page", String(params.page));
  const query = search.toString();
  return `${query ? `/concours?${query}` : "/concours"}${hash}`;
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default async function PapersPage({
  searchParams,
}: {
  searchParams: Promise<{
    school?: string;
    subject?: string;
    track?: string;
    year?: string;
    q?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;
  const school = SCHOOLS.includes(params.school ?? "") ? params.school : undefined;
  const subject = SUBJECTS.includes(params.subject as Subject) ? (params.subject as Subject) : undefined;
  const track = isSpeLevel(params.track) ? (params.track as SpeLevel) : undefined;
  const parsedYear = params.year ? Number(params.year) : undefined;
  const year = parsedYear && !Number.isNaN(parsedYear) ? parsedYear : undefined;
  const rawQuery = params.q?.trim() ?? "";
  const query = normalize(rawQuery);

  // On garde l'année hors du périmètre pour proposer toutes les sessions
  // disponibles avec les autres filtres actifs.
  const scopePapers = await getPapers({ school, subject, track });
  const yearPapers = year ? scopePapers.filter((paper) => paper.year === year) : scopePapers;
  const filteredPapers = query
    ? yearPapers.filter((paper) =>
        normalize(
          [paper.title, paper.school, paper.short ?? "", paper.subject, paper.track ?? "", String(paper.year)].join(" "),
        ).includes(query),
      )
    : yearPapers;

  const years = [...new Set(scopePapers.map((paper) => paper.year).filter(Boolean))].sort((a, b) => b - a);
  const yearRange = year
    ? String(year)
    : years.length
      ? `${Math.min(...years)} — ${Math.max(...years)}`
      : "toutes sessions";
  const correctionCount = filteredPapers.filter((paper) => paper.correction).length;
  const hasFilters = Boolean(school || subject || track || year || rawQuery);

  const totalPages = pageCount(filteredPapers.length, PAPER_PAGE_SIZE);
  const currentPage = clampPage(params.page, totalPages);
  const pageStart = (currentPage - 1) * PAPER_PAGE_SIZE;
  const pagePapers = filteredPapers.slice(pageStart, pageStart + PAPER_PAGE_SIZE);
  const filterState = { school, subject, track, year, q: rawQuery };
  const filterHref = (next: Partial<typeof filterState> & { page?: number } = {}) =>
    buildHref({ ...filterState, ...next }, "#sujets");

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
              Retrouve les sujets et corrigés des concours qui comptent, filtres par école, filière et année.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="file" /> {filteredPapers.length} sujets
              </span>
              <span className="hero-meta-pill">
                <Icon name="checkCircle" /> {correctionCount} corrigés
              </span>
              <span className="hero-meta-pill">
                <Icon name="calendar" /> Sessions {yearRange}
              </span>
            </div>
            <form className="page-hero-search" action="/concours#sujets" method="get" role="search">
              {school ? <input type="hidden" name="school" value={school} /> : null}
              {subject ? <input type="hidden" name="subject" value={subject} /> : null}
              {track ? <input type="hidden" name="track" value={track} /> : null}
              {year ? <input type="hidden" name="year" value={year} /> : null}
              <span>
                <Icon name="search" />
              </span>
              <input
                type="search"
                name="q"
                placeholder="Chercher un concours, une épreuve, une année…"
                defaultValue={rawQuery}
                aria-label="Rechercher dans la banque de concours"
              />
            </form>
            <div className="page-hero-deco page-hero-deco--exam" aria-hidden="true">
              <span>X</span>
              <span>CC</span>
              <span>MPI</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section papers-section" id="sujets">
        <div className="container">
          <div className="paper-toolbar-wrap sticky-toolbar">
            <div className="paper-toolbar">
              <div className="paper-filter-row">
                <span className="paper-filter-label">Concours</span>
                <div className="paper-filter-scroll paper-schools" role="group" aria-label="Filtrer par concours">
                  <Link className={`filter-pill ${!school ? "is-active" : ""}`} href={filterHref()}>
                    Tous
                  </Link>
                  {SCHOOLS.map((item) => (
                    <Link
                      key={item}
                      className={`filter-pill ${school === item ? "is-active" : ""}`}
                      href={filterHref({ school: item })}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="paper-filter-row">
                <span className="paper-filter-label">Matière</span>
                <div className="paper-filter-scroll" role="group" aria-label="Filtrer par matière">
                  <Link
                    className={`filter-pill filter-pill--sm ${!subject ? "is-active" : ""}`}
                    href={filterHref({ subject: undefined })}
                  >
                    Toutes
                  </Link>
                  {SUBJECTS.map((item) => (
                    <Link
                      key={item}
                      className={`filter-pill filter-pill--sm ${subject === item ? "is-active" : ""}`}
                      href={filterHref({ subject: item })}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
                <div className="paper-filter-meta">
                  {hasFilters ? (
                    <Link className="filter-reset" href="/concours#sujets">
                      Effacer
                    </Link>
                  ) : null}
                  <span className="library-count">
                    <strong>{filteredPapers.length}</strong> sujets
                  </span>
                </div>
              </div>

              <div className="paper-filter-row">
                <span className="paper-filter-label">Filière</span>
                <div className="paper-filter-scroll" role="group" aria-label="Filtrer par filière">
                  <Link
                    className={`filter-pill filter-pill--sm ${!track ? "is-active" : ""}`}
                    href={filterHref({ track: undefined })}
                  >
                    Toutes
                  </Link>
                  {PAPER_TRACKS.map((item) => (
                    <Link
                      key={item}
                      className={`filter-pill filter-pill--sm ${track === item ? "is-active" : ""}`}
                      href={filterHref({ track: item })}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="paper-filter-row">
                <span className="paper-filter-label">Année</span>
                <div className="paper-filter-scroll paper-years" role="group" aria-label="Filtrer par année">
                  <Link
                    className={`filter-pill filter-pill--sm ${!year ? "is-active" : ""}`}
                    href={filterHref({ year: undefined })}
                  >
                    Toutes
                  </Link>
                  {years.map((item) => (
                    <Link
                      key={item}
                      className={`filter-pill filter-pill--sm ${year === item ? "is-active" : ""}`}
                      href={filterHref({ year: item })}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {filteredPapers.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">
                <Icon name="search" />
              </span>
              <h3>Rien dans cette étagère.</h3>
              <p>Essaie une autre école, une autre année, ou efface ta recherche.</p>
              <Link className="btn btn--dark" href="/concours#sujets">
                Réinitialiser les filtres
              </Link>
            </div>
          ) : (
            <>
              <div className="paper-grid">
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
                        href={filterHref({ page: currentPage - 1 })}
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
                          href={filterHref({ page: item })}
                          aria-current={item === currentPage ? "page" : undefined}
                        >
                          {item}
                        </Link>
                      ),
                    )}

                    {currentPage < totalPages ? (
                      <Link
                        className="pagination-arrow"
                        href={filterHref({ page: currentPage + 1 })}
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

          <div className="papers-aside reveal">
            <div className="papers-aside-art">
              <Icon name="file" />
            </div>
            <div>
              <h3>Une correction à signaler ?</h3>
              <p>Nos corrigés sont relus, mais une coquille reste toujours possible. Signale-la sur le forum : on corrige vite.</p>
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
