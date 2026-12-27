"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import {
  FilterChoiceGroup,
  normalizeFilterText,
  toggleFilterValue,
  type FilterChoice,
} from "./filter-choice-group";
import {
  COURSE_LEVELS,
  COURSE_SOURCE_IDS,
  COURSE_SUBJECTS,
  EMPTY_COURSE_FILTERS,
  computeCourseFacetCounts,
  countActiveCourseFilters,
  courseFilterHref,
  matchesCourseFilterItem,
  type CourseFilterItem,
  type CourseFilters,
  type CourseLevel,
  type CourseSourceId,
  type CourseSubject,
} from "@/lib/content/course-filter-state";

export type CourseFilterSource = {
  id: CourseSourceId;
  name: string;
  logo: string | null;
  mark: string;
  tone: "lime" | "sky" | "peach";
};

type CourseFilterDialogProps = {
  items: CourseFilterItem[];
  sources: readonly CourseFilterSource[];
  initialFilters: CourseFilters;
  /** Masque le bouton « Filtres » quand la carte source sert de déclencheur. */
  hideTrigger?: boolean;
  /**
   * Masque la facette « Source » et la verrouille sur `initialFilters.sources` :
   * la carte source cliquée a déjà choisi la source, le panneau ne sert plus
   * qu’à choisir la filière et la matière proposées par cette source.
   */
  hideSourceFilter?: boolean;
  /** État contrôlé, utilisé par les cartes de source. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
};

/**
 * Panneau de filtres de la bibliothèque de cours.
 *
 * Même fonctionnement que celui des concours : les choix sont faits en local
 * puis appliqués d’un bloc depuis le bouton du bas. L’URL reste la source de
 * vérité pour le rendu serveur et les liens partageables.
 */
export function CourseFilterDialog({
  items,
  sources,
  initialFilters,
  hideTrigger = false,
  hideSourceFilter = false,
  open: controlledOpen,
  onOpenChange,
  title = "Filtres",
}: CourseFilterDialogProps) {
  const router = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const [draft, setDraft] = useState<CourseFilters>(initialFilters);
  const [filterQuery, setFilterQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (isControlled) onOpenChange?.(next);
      else setInternalOpen(next);
    },
    [isControlled, onOpenChange],
  );

  const triggerCount = countActiveCourseFilters({
    ...initialFilters,
    q: hideSourceFilter ? "" : initialFilters.q,
  });
  const draftCount = countActiveCourseFilters(draft);
  // Source verrouillée : « Tout effacer » ne retire que matière et filière.
  const clearableCount = hideSourceFilter
    ? new Set(draft.subjects).size + new Set(draft.levels).size + (draft.q ? 1 : 0)
    : draftCount;

  const resultCount = useMemo(
    () =>
      items.filter((item) =>
        matchesCourseFilterItem(item, { ...draft, q: hideSourceFilter ? "" : draft.q }),
      ).length,
    [items, draft, hideSourceFilter],
  );

  const facetCounts = useMemo(
    () => computeCourseFacetCounts(items, { ...draft, q: hideSourceFilter ? "" : draft.q }),
    [items, draft, hideSourceFilter],
  );

  const normalizedQuery = normalizeFilterText(filterQuery);

  const matchesChoice = (label: string) =>
    !normalizedQuery || normalizeFilterText(label).includes(normalizedQuery);

  const visibleChoices = (title: string, choices: FilterChoice[]) => {
    if (!normalizedQuery) return choices;
    if (normalizeFilterText(title).includes(normalizedQuery)) return choices;
    return choices.filter((choice) => matchesChoice(choice.label));
  };

  const sourceChoices: FilterChoice[] = sources.map((source) => ({
    value: source.id,
    label: source.name,
    count: facetCounts.bySource.find((entry) => entry.source === source.id)?.count ?? 0,
    logo: source.logo ?? undefined,
    mark: source.mark,
    tone: source.tone,
  }));

  // Source verrouillée : ne proposer que les matières et filières qu’elle couvre.
  const lockedItems = hideSourceFilter
    ? items.filter((item) => initialFilters.sources.includes(item.source))
    : items;

  const subjectChoices: FilterChoice[] = COURSE_SUBJECTS.filter(
    (subject) => !hideSourceFilter || lockedItems.some((item) => item.subjects.includes(subject)),
  ).map((subject) => ({
    value: subject,
    label: subject,
    count: facetCounts.bySubject.find((entry) => entry.subject === subject)?.count ?? 0,
  }));

  const levelChoices: FilterChoice[] = COURSE_LEVELS.filter(
    (level) => !hideSourceFilter || lockedItems.some((item) => item.levels.includes(level)),
  ).map((level) => ({
    value: level,
    label: level,
    count: facetCounts.byLevel.find((entry) => entry.level === level)?.count ?? 0,
  }));

  const visibleSources = hideSourceFilter ? [] : visibleChoices("Source", sourceChoices);
  const visibleSubjects = visibleChoices("Matière", subjectChoices);
  const visibleLevels = visibleChoices("Filière", levelChoices);

  const noFilterMatch =
    Boolean(normalizedQuery) &&
    visibleSources.length === 0 &&
    visibleSubjects.length === 0 &&
    visibleLevels.length === 0;

  const openPanel = () => {
    setDraft({ ...initialFilters, q: hideSourceFilter ? "" : initialFilters.q });
    setFilterQuery("");
    setOpen(true);
  };

  const closePanel = () => setOpen(false);

  const applyFilters = () => {
    const nextFilters = hideSourceFilter ? { ...draft, q: initialFilters.q } : draft;
    const href = courseFilterHref(nextFilters);
    setOpen(false);
    if (href !== courseFilterHref(initialFilters)) router.push(href);
  };

  useEffect(() => {
    if (isOpen && !wasOpen.current) {
      setDraft({ ...initialFilters, q: hideSourceFilter ? "" : initialFilters.q });
      setFilterQuery("");
    }
    wasOpen.current = isOpen;
  }, [hideSourceFilter, initialFilters, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, setOpen]);

  const formattedCount = new Intl.NumberFormat("fr-FR").format(resultCount);

  return (
    <>
      {hideTrigger ? null : (
        <button
          type="button"
          className={`filter-trigger ${triggerCount > 0 ? "is-active" : ""}`}
          onClick={openPanel}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        >
          <Icon name="funnel" />
          <span>Filtres</span>
          {triggerCount > 0 ? <span className="filter-trigger-count">{triggerCount}</span> : null}
        </button>
      )}

      {isOpen
        ? createPortal(
            <div
              className="paper-filter-overlay"
              onClick={(event) => {
                if (event.target === event.currentTarget) closePanel();
              }}
            >
              <div
                className="paper-filter-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="course-filter-title"
                ref={panelRef}
              >
                <div className="paper-filter-head">
                  <span className="paper-filter-head-icon" aria-hidden="true">
                    <Icon name="funnel" />
                  </span>
                  <h2 id="course-filter-title">{title}</h2>
                  <button
                    type="button"
                    className="paper-filter-close"
                    onClick={closePanel}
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
                              value as CourseSourceId,
                              COURSE_SOURCE_IDS,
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
                            subjects: toggleFilterValue(
                              current.subjects,
                              value as CourseSubject,
                              COURSE_SUBJECTS,
                            ),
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
                        allLabel="Tous"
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
                    onClick={() =>
                      setDraft((current) =>
                        hideSourceFilter
                          ? { ...current, subjects: [], levels: [] }
                          : EMPTY_COURSE_FILTERS,
                      )
                    }
                    disabled={clearableCount === 0}
                  >
                    Tout effacer
                  </button>
                  <button
                    type="button"
                    className="paper-filter-apply"
                    onClick={applyFilters}
                    disabled={resultCount === 0}
                  >
                    {resultCount === 0
                      ? "Aucun chapitre"
                      : `Afficher ${formattedCount} chapitre${resultCount > 1 ? "s" : ""}`}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
