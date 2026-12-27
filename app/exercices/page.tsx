import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ExerciseCatalogFiltersBar } from "@/components/content/exercise-catalog-filters";
import { PracticeExerciseLibrary } from "@/components/content/practice-exercise-library";
import { PracticeParcours } from "@/components/content/practice-parcours";
import {
  computeExerciseCatalogFacetCounts,
  countActiveExerciseCatalogFilters,
  exerciseCatalogFilterHref,
  parseExerciseCatalogFilters,
} from "@/lib/content/exercise-catalog-filter";
import {
  getFilteredPracticeExercises,
  getPracticeExerciseChapterOptions,
  getPracticeExerciseFilterItems,
} from "@/lib/content/practice-exercises";
import {
  PRACTICE_DIFFICULTIES,
  PRACTICE_DIFFICULTY_META,
  PRACTICE_SOURCES,
  getPracticeSource,
  type PracticeDifficulty,
  type PracticeSourceId,
} from "@/lib/content/practice-types";
import { getSavedItemIds } from "@/lib/personal/saved-ids";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const filters = parseExerciseCatalogFilters(params);

  return buildMetadata({
    title: "Exercices MPSI, MP, PCSI, PSI, MP2I, MPI, PC — Medil",
    description:
      "Banque d’exercices de maths, physique et informatique alignée sur les cours Medil : MPSI, MP2I, PCSI, MP, MPI, PSI et PC. Sources Medil, Henri-IV, Bibmath, Exo7, Maths-France, Troesch, CPGE Paradise et Dupuy de Lôme, filtres par difficulté et chapitre.",
    path: "/exercices",
    noindex: countActiveExerciseCatalogFilters(filters) > 0,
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

export default async function ExercisesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters = parseExerciseCatalogFilters(params);
  const items = getPracticeExerciseFilterItems();
  const chapters = getPracticeExerciseChapterOptions();
  const exercises = getFilteredPracticeExercises(filters);
  const facetCounts = computeExerciseCatalogFacetCounts(items, filters);
  const savedExerciseIds = new Set(await getSavedItemIds("exercise"));

  const quickSourceHref = (source: PracticeSourceId) =>
    exerciseCatalogFilterHref({ ...filters, sources: nextSingle(filters.sources, source) });
  const quickDifficultyHref = (difficulty: PracticeDifficulty) =>
    exerciseCatalogFilterHref({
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

  const totalSources = PRACTICE_SOURCES.length;
  const filteredSource =
    filters.sources.length === 1 ? getPracticeSource(filters.sources[0]) : null;

  return (
    <>
      <section className="page-hero page-hero--exercises practice-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Exercices · MPSI · PCSI · MP · PSI · MP2I · MPI · PC
            </p>
            <h1>
              Un exercice,
              <br />
              <span className="serif-italic">le bon chapitre.</span>
            </h1>
            <p className="page-hero-description">
              Maths, physique et informatique : des exercices progressifs, alignés sur les cours
              Medil et filtrés par source, filière, difficulté et chapitre. Medil, Henri-IV,
              Bibmath, Exo7, Maths-France, Troesch, CPGE Paradise et Dupuy de Lôme réunis dans un
              même parcours.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="target" /> {items.length} exercices
              </span>
              <span className="hero-meta-pill">
                <Icon name="users" /> {totalSources} sources
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> 7 filières
              </span>
              <span className="hero-meta-pill">
                <Icon name="flame" /> Difficulté 1 → 5
              </span>
            </div>
            <div className="page-hero-deco page-hero-deco--sigma" aria-hidden="true">
              ∫
            </div>
            <div className="page-hero-deco page-hero-deco--stars" aria-hidden="true">
              ★<br />★<br />★
            </div>
          </div>
        </div>
      </section>

      <section className="section practice-section">
        <div className="container">
          <PracticeParcours mode="exercices" />

          <div className="practice-quick reveal" aria-label="Accès rapide aux filtres">
            <div className="practice-quick-row">
              <span className="practice-quick-label">Source</span>
              <div className="practice-quick-chips">
                <QuickChip
                  href={exerciseCatalogFilterHref({ ...filters, sources: [] })}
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
                  href={exerciseCatalogFilterHref({ ...filters, difficulties: [] })}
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

          <ExerciseCatalogFiltersBar
            filters={filters}
            items={items}
            chapters={chapters}
            exerciseCount={exercises.length}
          />

          {filteredSource?.description ? (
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
                {filteredSource.url.startsWith("http") ? (
                  <a href={filteredSource.url} target="_blank" rel="noopener noreferrer">
                    Site source <Icon name="arrowUpRight" />
                  </a>
                ) : null}
              </p>
            </div>
          ) : null}

          <PracticeExerciseLibrary
            exercises={exercises}
            selectedLevels={filters.levels}
            savedIds={savedExerciseIds}
            emptyHref={exerciseCatalogFilterHref({
              sources: [],
              subjects: [],
              levels: [],
              difficulties: [],
              chapters: [],
              q: "",
            })}
          />

          <div className="resources-footer practice-footer reveal">
            <div className="resources-footer-icon" aria-hidden="true">
              <Icon name="file" />
            </div>
            <div className="resources-footer-copy">
              <h3>Envie d’un vrai problème, plus long ?</h3>
              <p>
                Les problèmes Medil, Troesch, Bibmath, Exo7 et les annales de concours prolongent
                chaque chapitre avec des durées de 1h à 4h.
              </p>
            </div>
            <div className="resources-footer-actions">
              <Link className="btn btn--dark" href="/problemes">
                Les problèmes <Icon name="target" />
              </Link>
              <Link className="btn btn--outline" href="/cours">
                Les cours alignés <Icon name="book" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
