"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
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
};

type Choice = {
  value: string;
  label: string;
  count: number;
  logo?: string;
  mark?: string;
  tone?: "lime" | "sky" | "peach";
};

function normalizeFilterText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function toggleValue<T extends string>(values: T[], value: T, order: readonly T[]) {
  const next = new Set(values);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return order.filter((item) => next.has(item));
}

function ChoiceGroup({
  choices,
  selected,
  allLabel,
  allCount,
  showAll = true,
  onToggle,
  onClear,
  groupLabel,
}: {
  choices: Choice[];
  selected: string[];
  allLabel: string;
  allCount: number;
  showAll?: boolean;
  onToggle: (value: string) => void;
  onClear: () => void;
  groupLabel: string;
}) {
  return (
    <div className="paper-filter-choices" role="group" aria-label={groupLabel}>
      {showAll ? (
        <button
          type="button"
          className={`paper-filter-choice ${selected.length === 0 ? "is-active" : ""}`}
          aria-pressed={selected.length === 0}
          onClick={onClear}
        >
          <span>{allLabel}</span>
          <span className="paper-filter-choice-count">{allCount}</span>
        </button>
      ) : null}
      {choices.map((choice) => {
        const active = selected.includes(choice.value);
        return (
          <button
            key={choice.value}
            type="button"
            className={`paper-filter-choice ${active ? "is-active" : ""} ${
              choice.count === 0 && !active ? "is-zero" : ""
            }`}
            aria-pressed={active}
            onClick={() => onToggle(choice.value)}
          >
            <span className="paper-filter-choice-main">
              {choice.logo ? (
                <span className="paper-filter-choice-logo" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={choice.logo} alt="" decoding="async" />
                </span>
              ) : choice.mark ? (
                <span
                  className={`paper-filter-choice-mark paper-filter-choice-mark--${choice.tone}`}
                  aria-hidden="true"
                >
                  {choice.mark}
                </span>
              ) : null}
              <span>{choice.label}</span>
            </span>
            <span className="paper-filter-choice-count">{choice.count}</span>
          </button>
        );
      })}
    </div>
  );
}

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
}: CourseFilterDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<CourseFilters>(initialFilters);
  const [filterQuery, setFilterQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const triggerCount = countActiveCourseFilters(initialFilters);
  const draftCount = countActiveCourseFilters(draft);

  const resultCount = useMemo(
    () => items.filter((item) => matchesCourseFilterItem(item, draft)).length,
    [items, draft],
  );

  const facetCounts = useMemo(() => computeCourseFacetCounts(items, draft), [items, draft]);

  const normalizedQuery = normalizeFilterText(filterQuery);

  const matchesChoice = (label: string) =>
    !normalizedQuery || normalizeFilterText(label).includes(normalizedQuery);

  const visibleChoices = (title: string, choices: Choice[]) => {
    if (!normalizedQuery) return choices;
    if (normalizeFilterText(title).includes(normalizedQuery)) return choices;
    return choices.filter((choice) => matchesChoice(choice.label));
  };

  const sourceChoices: Choice[] = sources.map((source) => ({
    value: source.id,
    label: source.name,
    count: facetCounts.bySource.find((entry) => entry.source === source.id)?.count ?? 0,
    logo: source.logo ?? undefined,
    mark: source.mark,
    tone: source.tone,
  }));

  const subjectChoices: Choice[] = COURSE_SUBJECTS.map((subject) => ({
    value: subject,
    label: subject,
    count: facetCounts.bySubject.find((entry) => entry.subject === subject)?.count ?? 0,
  }));

  const levelChoices: Choice[] = COURSE_LEVELS.map((level) => ({
    value: level,
    label: level,
    count: facetCounts.byLevel.find((entry) => entry.level === level)?.count ?? 0,
  }));

  const visibleSources = visibleChoices("Source", sourceChoices);
  const visibleSubjects = visibleChoices("Matière", subjectChoices);
  const visibleLevels = visibleChoices("Niveau", levelChoices);

  const noFilterMatch =
    Boolean(normalizedQuery) &&
    visibleSources.length === 0 &&
    visibleSubjects.length === 0 &&
    visibleLevels.length === 0;

  const openPanel = () => {
    setDraft(initialFilters);
    setFilterQuery("");
    setOpen(true);
  };

  const closePanel = () => setOpen(false);

  const applyFilters = () => {
    const href = courseFilterHref(draft);
    setOpen(false);
    if (href !== courseFilterHref(initialFilters)) router.push(href);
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

  const formattedCount = new Intl.NumberFormat("fr-FR").format(resultCount);

  return (
    <>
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

      {open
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
                  <h2 id="course-filter-title">Filtres</h2>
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
                      <ChoiceGroup
                        groupLabel="Filtrer par source"
                        choices={visibleSources}
                        selected={draft.sources}
                        allLabel="Toutes"
                        allCount={facetCounts.totals.sources}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            sources: toggleValue(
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
                      <ChoiceGroup
                        groupLabel="Filtrer par matière"
                        choices={visibleSubjects}
                        selected={draft.subjects}
                        allLabel="Toutes"
                        allCount={facetCounts.totals.subjects}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            subjects: toggleValue(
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
                      <h3>Niveau</h3>
                      <ChoiceGroup
                        groupLabel="Filtrer par niveau"
                        choices={visibleLevels}
                        selected={draft.levels}
                        allLabel="Tous"
                        allCount={facetCounts.totals.levels}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            levels: toggleValue(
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
                    onClick={() => setDraft(EMPTY_COURSE_FILTERS)}
                    disabled={draftCount === 0}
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
