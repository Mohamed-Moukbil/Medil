"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import {
  EMPTY_RESOURCE_FILTERS,
  RESOURCE_CATEGORIES,
  RESOURCE_CATEGORY_IDS,
  RESOURCE_LEVELS,
  RESOURCE_SUBJECTS,
  computeResourceFacetCounts,
  countActiveResourceFilters,
  matchesResourceFilterItem,
  resourceFilterHref,
  type ResourceCategoryId,
  type ResourceFilterItem,
  type ResourceFilters,
  type ResourceLevel,
  type ResourceSubject,
} from "@/lib/content/resource-filter-state";
import {
  FilterChoiceGroup,
  normalizeFilterText,
  toggleFilterValue,
  type FilterChoice,
} from "./filter-choice-group";

type ResourceFilterDialogProps = {
  items: ResourceFilterItem[];
  initialFilters: ResourceFilters;
};

/**
 * Panneau de filtres de la bibliothèque de ressources.
 *
 * Même fonctionnement que les filtres de cours, d’exercices et de concours :
 * les choix sont faits en local puis appliqués d’un bloc. L’URL reste la
 * source de vérité.
 */
export function ResourceFilterDialog({ items, initialFilters }: ResourceFilterDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ResourceFilters>(initialFilters);
  const [filterQuery, setFilterQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const triggerCount = countActiveResourceFilters(initialFilters);
  const draftCount = countActiveResourceFilters(draft);

  const resultCount = useMemo(
    () => items.filter((item) => matchesResourceFilterItem(item, draft)).length,
    [items, draft],
  );

  const facetCounts = useMemo(() => computeResourceFacetCounts(items, draft), [items, draft]);

  const normalizedQuery = normalizeFilterText(filterQuery);

  const matchesChoice = (label: string) =>
    !normalizedQuery || normalizeFilterText(label).includes(normalizedQuery);

  const visibleChoices = (title: string, choices: FilterChoice[]) => {
    if (!normalizedQuery) return choices;
    if (normalizeFilterText(title).includes(normalizedQuery)) return choices;
    return choices.filter((choice) => matchesChoice(choice.label));
  };

  const categoryChoices: FilterChoice[] = RESOURCE_CATEGORIES.map((category) => ({
    value: category.id,
    label: category.label,
    count:
      facetCounts.byCategory.find((entry) => entry.category === category.id)?.count ?? 0,
  }));

  const subjectChoices: FilterChoice[] = RESOURCE_SUBJECTS.map((subject) => ({
    value: subject,
    label: subject,
    count: facetCounts.bySubject.find((entry) => entry.subject === subject)?.count ?? 0,
  }));

  const levelChoices: FilterChoice[] = RESOURCE_LEVELS.map((level) => ({
    value: level,
    label: level,
    count: facetCounts.byLevel.find((entry) => entry.level === level)?.count ?? 0,
  }));

  const visibleCategories = visibleChoices("Rayon", categoryChoices);
  const visibleSubjects = visibleChoices("Matière", subjectChoices);
  const visibleLevels = visibleChoices("Filière", levelChoices);

  const noFilterMatch =
    Boolean(normalizedQuery) &&
    visibleCategories.length === 0 &&
    visibleSubjects.length === 0 &&
    visibleLevels.length === 0;

  const openPanel = () => {
    setDraft(initialFilters);
    setFilterQuery("");
    setOpen(true);
  };

  const closePanel = () => setOpen(false);

  const applyFilters = () => {
    const href = resourceFilterHref(draft);
    setOpen(false);
    if (href !== resourceFilterHref(initialFilters)) router.push(href);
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
                aria-labelledby="resource-filter-title"
                ref={panelRef}
              >
                <div className="paper-filter-head">
                  <span className="paper-filter-head-icon" aria-hidden="true">
                    <Icon name="funnel" />
                  </span>
                  <h2 id="resource-filter-title">Filtres</h2>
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

                  {visibleCategories.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Rayon</h3>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par rayon"
                        choices={visibleCategories}
                        selected={draft.categories}
                        allLabel="Tous"
                        allCount={facetCounts.totals.categories}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            categories: toggleFilterValue(
                              current.categories,
                              value as ResourceCategoryId,
                              RESOURCE_CATEGORY_IDS,
                            ),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, categories: [] }))}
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
                              value as ResourceSubject,
                              RESOURCE_SUBJECTS,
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
                        allLabel="Toutes"
                        allCount={facetCounts.totals.levels}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            levels: toggleFilterValue(
                              current.levels,
                              value as ResourceLevel,
                              RESOURCE_LEVELS,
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
                    onClick={() => setDraft(EMPTY_RESOURCE_FILTERS)}
                    disabled={draftCount === 0}
                  >
                    Tout effacer
                  </button>
                  <button type="button" className="paper-filter-apply" onClick={applyFilters}>
                    {resultCount === 0
                      ? "Voir les résultats"
                      : `Afficher ${formattedCount} ressource${resultCount > 1 ? "s" : ""}`}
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
