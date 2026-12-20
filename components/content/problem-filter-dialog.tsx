"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import {
  EMPTY_PROBLEM_FILTERS,
  PROBLEM_DIFFICULTIES,
  PROBLEM_DURATIONS,
  PROBLEM_THEMES,
  computeProblemFacetCounts,
  countActiveProblemFilters,
  matchesProblemFilterItem,
  problemFilterHref,
  type ProblemDifficulty,
  type ProblemDuration,
  type ProblemFilterItem,
  type ProblemFilters,
  type ProblemTheme,
} from "@/lib/content/problem-filter-state";
import {
  FilterChoiceGroup,
  normalizeFilterText,
  toggleFilterValue,
  type FilterChoice,
} from "./filter-choice-group";

type ProblemFilterDialogProps = {
  items: ProblemFilterItem[];
  initialFilters: ProblemFilters;
};

/**
 * Panneau de filtres de la sélection de problèmes d’Alain Troesch.
 *
 * Les choix sont faits en local puis appliqués d’un bloc. L’URL reste la
 * source de vérité pour le rendu serveur et les liens partageables.
 */
export function ProblemFilterDialog({
  items,
  initialFilters,
}: ProblemFilterDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ProblemFilters>(initialFilters);
  const [filterQuery, setFilterQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const triggerCount = countActiveProblemFilters(initialFilters);
  const draftCount = countActiveProblemFilters(draft);

  const resultCount = useMemo(
    () => items.filter((item) => matchesProblemFilterItem(item, draft)).length,
    [items, draft],
  );

  const facetCounts = useMemo(
    () => computeProblemFacetCounts(items, draft),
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

  const themeChoices: FilterChoice[] = PROBLEM_THEMES.map((theme) => ({
    value: theme,
    label: theme,
    count: facetCounts.byTheme.find((entry) => entry.theme === theme)?.count ?? 0,
  }));

  const durationChoices: FilterChoice[] = PROBLEM_DURATIONS.map((duration) => ({
    value: duration,
    label: duration,
    count: facetCounts.byDuration.find((entry) => entry.duration === duration)?.count ?? 0,
  }));

  const difficultyChoices: FilterChoice[] = PROBLEM_DIFFICULTIES.map((difficulty) => ({
    value: difficulty,
    label: difficulty,
    count:
      facetCounts.byDifficulty.find((entry) => entry.difficulty === difficulty)?.count ?? 0,
  }));

  const visibleThemes = visibleChoices("Thème", themeChoices);
  const visibleDurations = visibleChoices("Durée", durationChoices);
  const visibleDifficulties = visibleChoices("Difficulté", difficultyChoices);

  const noFilterMatch =
    Boolean(normalizedQuery) &&
    visibleThemes.length === 0 &&
    visibleDurations.length === 0 &&
    visibleDifficulties.length === 0;

  const openPanel = () => {
    setDraft(initialFilters);
    setFilterQuery("");
    setOpen(true);
  };

  const closePanel = () => setOpen(false);

  const applyFilters = () => {
    const href = problemFilterHref(draft);
    setOpen(false);
    if (href !== problemFilterHref(initialFilters)) router.push(href);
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
        {triggerCount > 0 ? (
          <span className="filter-trigger-count">{triggerCount}</span>
        ) : null}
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
                aria-labelledby="problem-filter-title"
                ref={panelRef}
              >
                <div className="paper-filter-head">
                  <span className="paper-filter-head-icon" aria-hidden="true">
                    <Icon name="funnel" />
                  </span>
                  <h2 id="problem-filter-title">Filtres</h2>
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
                      placeholder="Rechercher un thème, une durée, une difficulté"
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

                  {visibleThemes.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Thème</h3>
                      <p className="paper-filter-section-hint">
                        Les thèmes suivent l’ordre du sommaire d’Alain Troesch.
                      </p>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par thème"
                        choices={visibleThemes}
                        selected={draft.themes}
                        allLabel="Tous les thèmes"
                        allCount={facetCounts.totals.themes}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            themes: toggleFilterValue(
                              current.themes,
                              value as ProblemTheme,
                              PROBLEM_THEMES,
                            ),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, themes: [] }))}
                      />
                    </section>
                  ) : null}

                  {visibleDurations.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Durée</h3>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par durée"
                        choices={visibleDurations}
                        selected={draft.durations}
                        allLabel="Toutes les durées"
                        allCount={facetCounts.totals.durations}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            durations: toggleFilterValue(
                              current.durations,
                              value as ProblemDuration,
                              PROBLEM_DURATIONS,
                            ),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, durations: [] }))}
                      />
                    </section>
                  ) : null}

                  {visibleDifficulties.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Difficulté</h3>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par difficulté"
                        choices={visibleDifficulties}
                        selected={draft.difficulties}
                        allLabel="Toutes les difficultés"
                        allCount={facetCounts.totals.difficulties}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            difficulties: toggleFilterValue(
                              current.difficulties,
                              value as ProblemDifficulty,
                              PROBLEM_DIFFICULTIES,
                            ),
                          }))
                        }
                        onClear={() =>
                          setDraft((current) => ({ ...current, difficulties: [] }))
                        }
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
                    onClick={() => setDraft(EMPTY_PROBLEM_FILTERS)}
                    disabled={draftCount === 0}
                  >
                    Tout effacer
                  </button>
                  <button type="button" className="paper-filter-apply" onClick={applyFilters}>
                    {resultCount === 0
                      ? "Voir les résultats"
                      : `Afficher ${formattedCount} problème${resultCount > 1 ? "s" : ""}`}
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
