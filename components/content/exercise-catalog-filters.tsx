"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import { COURSE_LEVELS, type CourseLevel } from "@/lib/content/course-filter-state";
import {
  EMPTY_EXERCISE_CATALOG_FILTERS,
  computeExerciseCatalogFacetCounts,
  countActiveExerciseCatalogFilters,
  exerciseCatalogFilterHref,
  matchesExerciseCatalogItem,
  type ExerciseCatalogFilterItem,
  type ExerciseCatalogFilters,
} from "@/lib/content/exercise-catalog-filter";
import {
  PRACTICE_DIFFICULTIES,
  PRACTICE_DIFFICULTY_META,
  PRACTICE_SOURCES,
  getPracticeSource,
  type PracticeDifficulty,
  type PracticeSourceId,
} from "@/lib/content/practice-types";
import { SUBJECTS, type Subject } from "@/lib/content/taxonomy";
import {
  FilterChoiceGroup,
  normalizeFilterText,
  toggleFilterValue,
  type FilterChoice,
} from "./filter-choice-group";

type ChapterOption = { id: string; label: string };

type ExerciseCatalogFiltersProps = {
  filters: ExerciseCatalogFilters;
  items: ExerciseCatalogFilterItem[];
  chapters: ChapterOption[];
  exerciseCount: number;
};

function applyQuery(filters: ExerciseCatalogFilters, q: string): ExerciseCatalogFilters {
  return { ...filters, q: q.trim() };
}

export function ExerciseCatalogFiltersBar({
  filters,
  items,
  chapters,
  exerciseCount,
}: ExerciseCatalogFiltersProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ExerciseCatalogFilters>(filters);
  const [filterQuery, setFilterQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const triggerCount = countActiveExerciseCatalogFilters(filters);
  const draftCount = countActiveExerciseCatalogFilters(draft);
  const resultCount = useMemo(
    () => items.filter((item) => matchesExerciseCatalogItem(item, draft)).length,
    [items, draft],
  );
  const facetCounts = useMemo(
    () => computeExerciseCatalogFacetCounts(items, draft),
    [items, draft],
  );

  const normalizedQuery = normalizeFilterText(filterQuery);
  const matchesChoice = (label: string) =>
    !normalizedQuery || normalizeFilterText(label).includes(normalizedQuery);
  const visibleChoices = (title: string, choices: FilterChoice[]) => {
    if (!normalizedQuery) return choices;
    if (normalizeFilterText(title).includes(normalizedQuery)) return choices;
    return choices.filter((choice) => matchesChoice(choice.label));
  };

  const sourceChoices: FilterChoice[] = PRACTICE_SOURCES.map((source) => ({
    value: source.id,
    label: source.name,
    count: facetCounts.bySource[source.id] ?? 0,
    icon: source.icon ?? undefined,
    mark: source.mark,
    tone: source.tone,
  }));
  const subjectChoices: FilterChoice[] = SUBJECTS.map((subject) => ({
    value: subject,
    label: subject,
    count: facetCounts.bySubject[subject] ?? 0,
  }));
  const levelChoices: FilterChoice[] = COURSE_LEVELS.map((level) => ({
    value: level,
    label: level,
    count: facetCounts.byLevel[level] ?? 0,
  }));
  const difficultyChoices: FilterChoice[] = PRACTICE_DIFFICULTIES.map((difficulty) => ({
    value: String(difficulty),
    label: `${difficulty}/5 · ${PRACTICE_DIFFICULTY_META[difficulty].label}`,
    count: facetCounts.byDifficulty[difficulty] ?? 0,
  }));
  const chapterChoices: FilterChoice[] = chapters.map((chapter) => ({
    value: chapter.id,
    label: chapter.label,
    count: facetCounts.byChapter[chapter.id] ?? 0,
  }));

  const visibleSources = visibleChoices("Source", sourceChoices);
  const visibleSubjects = visibleChoices("Matière", subjectChoices);
  const visibleLevels = visibleChoices("Filière", levelChoices);
  const visibleDifficulties = visibleChoices("Difficulté", difficultyChoices);
  const visibleChapters = visibleChoices("Chapitre", chapterChoices).filter(
    (choice) => choice.count > 0 || draft.chapters.includes(choice.value),
  );

  const noFilterMatch =
    Boolean(normalizedQuery) &&
    visibleSources.length === 0 &&
    visibleSubjects.length === 0 &&
    visibleLevels.length === 0 &&
    visibleDifficulties.length === 0 &&
    visibleChapters.length === 0;

  const openPanel = () => {
    setDraft(filters);
    setFilterQuery("");
    setOpen(true);
  };

  const applyFilters = () => {
    const href = exerciseCatalogFilterHref(draft);
    setOpen(false);
    if (href !== exerciseCatalogFilterHref(filters)) router.push(href);
  };

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const query = String(data.get("q") ?? "");
    router.push(exerciseCatalogFilterHref(applyQuery(filters, query)));
  };

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.classList.add("no-scroll");
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = [
        ...panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((element) => element.offsetParent !== null || element === document.activeElement);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const animationFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", onKeyDown);
      window.cancelAnimationFrame(animationFrame);
      previous?.focus();
    };
  }, [open]);

  const chips = [
    ...filters.sources.map((sourceId) => ({
      key: `source-${sourceId}`,
      label: getPracticeSource(sourceId).shortName,
      href: exerciseCatalogFilterHref({
        ...filters,
        sources: filters.sources.filter((id) => id !== sourceId),
      }),
    })),
    ...filters.subjects.map((subject) => ({
      key: `subject-${subject}`,
      label: subject,
      href: exerciseCatalogFilterHref({
        ...filters,
        subjects: filters.subjects.filter((item) => item !== subject),
      }),
    })),
    ...filters.levels.map((level) => ({
      key: `level-${level}`,
      label: level,
      href: exerciseCatalogFilterHref({
        ...filters,
        levels: filters.levels.filter((item) => item !== level),
      }),
    })),
    ...filters.difficulties.map((difficulty) => ({
      key: `difficulty-${difficulty}`,
      label: `Difficulté ${difficulty}/5`,
      href: exerciseCatalogFilterHref({
        ...filters,
        difficulties: filters.difficulties.filter((item) => item !== difficulty),
      }),
    })),
    ...filters.chapters.map((chapterId) => ({
      key: `chapter-${chapterId}`,
      label: chapters.find((chapter) => chapter.id === chapterId)?.label ?? chapterId,
      href: exerciseCatalogFilterHref({
        ...filters,
        chapters: filters.chapters.filter((item) => item !== chapterId),
      }),
    })),
    ...(filters.q
      ? [
          {
            key: "q",
            label: `« ${filters.q} »`,
            href: exerciseCatalogFilterHref({ ...filters, q: "" }),
          },
        ]
      : []),
  ];

  const formattedCount = new Intl.NumberFormat("fr-FR").format(resultCount);

  return (
    <div className="practice-toolbar-wrap sticky-toolbar">
      <div className="practice-toolbar">
        <div className="practice-toolbar-main">
          <button
            type="button"
            className={`filter-trigger ${triggerCount > 0 ? "is-active" : ""}`}
            onClick={openPanel}
            aria-haspopup="dialog"
            aria-expanded={open}
          >
            <Icon name="funnel" />
            <span>Filtres</span>
            {triggerCount > 0 ? <span className="filter-trigger-count">{triggerCount}</span> : null}
          </button>

          <form className="practice-toolbar-search" onSubmit={submitSearch} role="search">
            <Icon name="search" />
            <label className="sr-only" htmlFor="exercise-catalog-search">
              Rechercher un exercice
            </label>
            <input
              key={filters.q}
              id="exercise-catalog-search"
              name="q"
              type="search"
              defaultValue={filters.q}
              placeholder="Titre, chapitre, notion, source…"
              autoComplete="off"
            />
            <button type="submit" aria-label="Lancer la recherche">
              <Icon name="arrowRight" />
            </button>
          </form>

          <span className="library-count" aria-live="polite">
            <strong>{exerciseCount}</strong> exercice{exerciseCount === 1 ? "" : "s"}
          </span>
        </div>

        <div className="practice-toolbar-sub">
          <div className="paper-active-filters" role="group" aria-label="Filtres actifs">
            {chips.length === 0 ? (
              <span className="paper-toolbar-hint">Toutes les sources · tous les niveaux</span>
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
          {triggerCount > 0 ? (
            <Link className="filter-reset" href="/exercices">
              Tout effacer
            </Link>
          ) : null}
        </div>
      </div>

      {open
        ? createPortal(
            <div
              className="paper-filter-overlay"
              onClick={(event) => {
                if (event.target === event.currentTarget) setOpen(false);
              }}
            >
              <div
                className="paper-filter-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="exercise-catalog-filter-title"
                ref={panelRef}
              >
                <div className="paper-filter-head">
                  <span className="paper-filter-head-icon" aria-hidden="true">
                    <Icon name="funnel" />
                  </span>
                  <h2 id="exercise-catalog-filter-title">Filtrer les exercices</h2>
                  <button
                    type="button"
                    className="paper-filter-close"
                    onClick={() => setOpen(false)}
                    aria-label="Fermer les filtres"
                    ref={closeButtonRef}
                  >
                    <Icon name="close" />
                  </button>
                </div>

                <div className="paper-filter-body">
                  <div className="paper-filter-search">
                    <Icon name="search" />
                    <input
                      type="search"
                      value={filterQuery}
                      onChange={(event) => setFilterQuery(event.target.value)}
                      placeholder="Rechercher un filtre"
                      aria-label="Rechercher dans les filtres"
                    />
                    {filterQuery ? (
                      <button
                        type="button"
                        className="paper-filter-search-clear"
                        onClick={() => setFilterQuery("")}
                        aria-label="Effacer la recherche de filtres"
                      >
                        <Icon name="close" />
                      </button>
                    ) : null}
                  </div>

                  {visibleSources.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Source</h3>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par source"
                        choices={visibleSources}
                        selected={draft.sources}
                        allLabel="Toutes"
                        allCount={facetCounts.totals.sources}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            sources: toggleFilterValue(
                              current.sources,
                              value as PracticeSourceId,
                              PRACTICE_SOURCES.map((source) => source.id),
                            ),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, sources: [] }))}
                      />
                    </section>
                  ) : null}

                  {visibleSubjects.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Matière</h3>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par matière"
                        choices={visibleSubjects}
                        selected={draft.subjects}
                        allLabel="Toutes"
                        allCount={facetCounts.totals.subjects}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            subjects: toggleFilterValue(current.subjects, value as Subject, SUBJECTS),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, subjects: [] }))}
                      />
                    </section>
                  ) : null}

                  {visibleLevels.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Filière</h3>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par filière"
                        choices={visibleLevels}
                        selected={draft.levels}
                        allLabel="Toutes"
                        allCount={facetCounts.totals.levels}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            levels: toggleFilterValue(
                              current.levels,
                              value as CourseLevel,
                              COURSE_LEVELS,
                            ),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, levels: [] }))}
                      />
                    </section>
                  ) : null}

                  {visibleDifficulties.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Difficulté</h3>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par difficulté"
                        choices={visibleDifficulties}
                        selected={draft.difficulties.map(String)}
                        allLabel="Toutes les difficultés"
                        allCount={facetCounts.totals.difficulties}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            difficulties: toggleFilterValue(
                              current.difficulties,
                              Number(value) as PracticeDifficulty,
                              PRACTICE_DIFFICULTIES,
                            ),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, difficulties: [] }))}
                      />
                    </section>
                  ) : null}

                  {visibleChapters.length > 0 ? (
                    <section className="paper-filter-section paper-filter-section--nested">
                      <h3>Chapitre du cours</h3>
                      <p className="paper-filter-section-hint">
                        Deuxième étage : choisis un chapitre pour ne garder que les exercices alignés.
                      </p>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par chapitre"
                        choices={visibleChapters}
                        selected={draft.chapters}
                        allLabel="Tous les chapitres"
                        allCount={facetCounts.totals.chapters}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            chapters: toggleFilterValue(
                              current.chapters,
                              value,
                              chapters.map((chapter) => chapter.id),
                            ),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, chapters: [] }))}
                      />
                    </section>
                  ) : null}

                  {noFilterMatch ? (
                    <div className="paper-filter-empty">
                      <Icon name="search" />
                      <p>Aucun filtre ne correspond à « {filterQuery} ».</p>
                    </div>
                  ) : null}
                </div>

                <div className="paper-filter-foot">
                  <button
                    type="button"
                    className="paper-filter-clear"
                    onClick={() => setDraft(EMPTY_EXERCISE_CATALOG_FILTERS)}
                    disabled={draftCount === 0}
                  >
                    Tout effacer
                  </button>
                  <button type="button" className="paper-filter-apply" onClick={applyFilters}>
                    {resultCount === 0
                      ? "Voir les résultats"
                      : `Afficher ${formattedCount} exercice${resultCount > 1 ? "s" : ""}`}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
