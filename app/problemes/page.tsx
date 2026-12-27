import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ProblemCatalogFiltersBar } from "@/components/content/problem-catalog-filters";
import { PracticeProblemLibrary } from "@/components/content/practice-problem-library";
import { PracticeParcours } from "@/components/content/practice-parcours";
import {
  computeProblemCatalogFacetCounts,
  countActiveProblemCatalogFilters,
  parseProblemCatalogFilters,
  problemCatalogFilterHref,
} from "@/lib/content/problem-catalog-filter";
import {
  PRACTICE_PROBLEM_THEMES,
  getFilteredPracticeProblems,
  getPracticeProblemFilterItems,
} from "@/lib/content/practice-problems";
import {
  PRACTICE_DIFFICULTIES,
  PRACTICE_DIFFICULTY_META,
  PRACTICE_SOURCES,
  getPracticeSource,
  type PracticeDifficulty,
  type PracticeSourceId,
} from "@/lib/content/practice-types";
import { TROESCH_PROBLEM_COUNT, TROESCH_SOURCE_PAGE_URL } from "@/lib/content/troesch-problems";
import { getSavedItemIds } from "@/lib/personal/saved-ids";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const filters = parseProblemCatalogFilters(params, PRACTICE_PROBLEM_THEMES);

  return buildMetadata({
    title: "Problèmes MPSI, MP, PCSI, PSI, MP2I, MPI, PC — Medil",
    description:
      "Problèmes de maths, physique et informatique pour toutes les filières : Medil, Alain Troesch (Louis-le-Grand), Bibmath, Exo7, Maths-France, CPGE Paradise, Dupuy de Lôme et Henri-IV. Filtres par source, filière, difficulté et thème.",
    path: "/problemes",
    noindex: countActiveProblemCatalogFilters(filters) > 0,
  });
}

function QuickChip({
  href,
  label,
  count,
  active,
  mark,
  tone,
  icon,
}: {
  href: string;
  label: string;
  count: number;
  active: boolean;
  mark?: string;
  tone?: string;
  icon?: string | null;
}) {
  return (
    <Link
      className={`practice-quick-chip ${active ? "is-active" : ""} ${count === 0 && !active ? "is-zero" : ""}`}
      href={href}
    >
      {icon ? (
        <span className="practice-quick-mark practice-quick-mark--icon" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={icon} alt="" decoding="async" />
        </span>
      ) : mark ? (
        <span className={`practice-quick-mark practice-quick-mark--${tone}`} aria-hidden="true">
          {mark}
        </span>
      ) : null}
      <span>{label}</span>
      <span className="practice-quick-count">{count}</span>
    </Link>
  );
}

function nextSingle<T>(current: readonly T[], value: T): T[] {
  return current.length === 1 && current[0] === value ? [] : [value];
}

export default async function ProblemesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters = parseProblemCatalogFilters(params, PRACTICE_PROBLEM_THEMES);
  const items = getPracticeProblemFilterItems();
  const problems = getFilteredPracticeProblems(filters);
  const facetCounts = computeProblemCatalogFacetCounts(items, filters);
  const savedProblemIds = new Set(await getSavedItemIds("problem"));

  const quickSourceHref = (source: PracticeSourceId) =>
    problemCatalogFilterHref({ ...filters, sources: nextSingle(filters.sources, source) });
  const quickDifficultyHref = (difficulty: PracticeDifficulty) =>
    problemCatalogFilterHref({
      ...filters,
      difficulties: nextSingle(filters.difficulties, difficulty),
    });

  const sourceCounts = Object.fromEntries(
    PRACTICE_SOURCES.map((source) => [source.id, facetCounts.bySource[source.id] ?? 0]),
  ) as Record<PracticeSourceId, number>;
  const difficultyCounts = Object.fromEntries(
    PRACTICE_DIFFICULTIES.map((difficulty) => [
      difficulty,
      facetCounts.byDifficulty[difficulty] ?? 0,
    ]),
  ) as Record<PracticeDifficulty, number>;

  const filteredSource =
    filters.sources.length === 1 ? getPracticeSource(filters.sources[0]) : null;

  return (
    <>
      <section className="page-hero page-hero--problems practice-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Problèmes · MPSI · PCSI · MP · PSI · MP2I · MPI · PC
            </p>
            <h1>
              Des problèmes,
              <br />
              <span className="serif-italic">pas des exercices géants.</span>
            </h1>
            <p className="page-hero-description">
              {items.length} problèmes de maths, physique et informatique, dont les{" "}
              {TROESCH_PROBLEM_COUNT} problèmes d’Alain Troesch (MPSI / MP2I) et des sélections
              Medil, Bibmath, Exo7, Maths-France, CPGE Paradise, Dupuy de Lôme et Henri-IV.
              Filtre par source, filière, difficulté et thème.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="layers" /> {items.length} problèmes
              </span>
              <span className="hero-meta-pill">
                <Icon name="users" /> {PRACTICE_SOURCES.length} sources
              </span>
              <span className="hero-meta-pill">
                <Icon name="book" /> {PRACTICE_PROBLEM_THEMES.length} thèmes
              </span>
              <span className="hero-meta-pill">
                <Icon name="book" /> Énoncés détaillés
              </span>
            </div>
            <div className="page-hero-deco page-hero-deco--sigma" aria-hidden="true">
              ∃
            </div>
            <div className="page-hero-deco page-hero-deco--stars" aria-hidden="true">
              ★<br />★<br />★
            </div>
          </div>
        </div>
      </section>

      <section className="section practice-section" id="problemes">
        <div className="container">
          <PracticeParcours mode="problemes" />

          <div className="practice-quick reveal" aria-label="Accès rapide aux filtres">
            <div className="practice-quick-row">
              <span className="practice-quick-label">Source</span>
              <div className="practice-quick-chips">
                <QuickChip
                  href={problemCatalogFilterHref({ ...filters, sources: [] })}
                  label="Toutes"
                  count={facetCounts.totals.sources}
                  active={filters.sources.length === 0}
                />
                {PRACTICE_SOURCES.map((source) => (
                  <QuickChip
                    key={source.id}
                    href={quickSourceHref(source.id)}
                    label={source.shortName}
                    count={sourceCounts[source.id]}
                    active={filters.sources.includes(source.id)}
                    mark={source.mark}
                    tone={source.tone}
                    icon={source.icon}
                  />
                ))}
              </div>
            </div>
            <div className="practice-quick-row">
              <span className="practice-quick-label">Difficulté</span>
              <div className="practice-quick-chips">
                <QuickChip
                  href={problemCatalogFilterHref({ ...filters, difficulties: [] })}
                  label="Toutes"
                  count={facetCounts.totals.difficulties}
                  active={filters.difficulties.length === 0}
                />
                {PRACTICE_DIFFICULTIES.map((difficulty) => (
                  <QuickChip
                    key={difficulty}
                    href={quickDifficultyHref(difficulty)}
                    label={`${difficulty}/5 · ${PRACTICE_DIFFICULTY_META[difficulty].label}`}
                    count={difficultyCounts[difficulty]}
                    active={filters.difficulties.includes(difficulty)}
                  />
                ))}
              </div>
            </div>
          </div>

          <ProblemCatalogFiltersBar
            filters={filters}
            items={items}
            themes={PRACTICE_PROBLEM_THEMES}
            problemCount={problems.length}
          />

          {filteredSource ? (
            <div className="practice-source-note reveal">
              <span
                className={`practice-source-mark${
                  filteredSource.icon
                    ? " practice-source-mark--icon"
                    : ` practice-source-mark--${filteredSource.tone}`
                }`}
                aria-hidden="true"
              >
                {filteredSource.icon ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={filteredSource.icon} alt="" decoding="async" />
                ) : (
                  filteredSource.mark
                )}
              </span>
              <p>
                <strong>{filteredSource.name}.</strong> {filteredSource.description}{" "}
                {filteredSource.id === "troesch" ? (
                  <a href={TROESCH_SOURCE_PAGE_URL} target="_blank" rel="noopener noreferrer">
                    Page source <Icon name="arrowUpRight" />
                  </a>
                ) : filteredSource.url.startsWith("http") ? (
                  <a href={filteredSource.url} target="_blank" rel="noopener noreferrer">
                    Site source <Icon name="arrowUpRight" />
                  </a>
                ) : null}
              </p>
            </div>
          ) : null}

          <PracticeProblemLibrary
            problems={problems}
            selectedLevels={filters.levels}
            savedIds={savedProblemIds}
            emptyHref={problemCatalogFilterHref({
              sources: [],
              subjects: [],
              levels: [],
              difficulties: [],
              themes: [],
              q: "",
            })}
          />

          <div className="resources-footer practice-footer reveal">
            <div className="resources-footer-icon" aria-hidden="true">
              <Icon name="file" />
            </div>
            <div className="resources-footer-copy">
              <h3>Passer aux annales de concours ?</h3>
              <p>
                Les sujets officiels X/ENS, Mines-Ponts, Centrale, CCINP et e3a sont alignés sur
                les mêmes cours et les mêmes filières.
              </p>
            </div>
            <div className="resources-footer-actions">
              <Link className="btn btn--dark" href="/concours">
                Banque de concours <Icon name="file" />
              </Link>
              <Link className="btn btn--outline" href="/exercices">
                Les exercices <Icon name="target" />
              </Link>
            </div>
          </div>

          <p className="resources-disclaimer problems-disclaimer">
            <Icon name="link" />
            Les PDF Troesch sont hébergés par Alain Troesch sur alain.troesch.free.fr ; les droits
            restent ceux de leur auteur. Les autres problèmes renvoient vers leur site source.
          </p>
        </div>
      </section>
    </>
  );
}
