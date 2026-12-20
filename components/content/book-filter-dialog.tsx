"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import {
  BOOK_KINDS,
  BOOK_KIND_IDS,
  BOOK_LEVELS,
  BOOK_SUBJECTS,
  EMPTY_BOOK_FILTERS,
  bookFilterHref,
  computeBookFacetCounts,
  countActiveBookFilters,
  matchesBookFilterItem,
  type BookFilterItem,
  type BookFilters,
  type BookKind,
  type BookLevel,
  type BookSubject,
} from "@/lib/content/book-filter-state";
import {
  FilterChoiceGroup,
  normalizeFilterText,
  toggleFilterValue,
  type FilterChoice,
} from "./filter-choice-group";

type BookFilterDialogProps = {
  items: BookFilterItem[];
  initialFilters: BookFilters;
};

/**
 * Panneau de filtres de la bibliothèque de livres.
 *
 * Même fonctionnement que les autres bibliothèques : les choix sont faits en
 * local puis appliqués d’un bloc. L’URL reste la source de vérité.
 */
export function BookFilterDialog({ items, initialFilters }: BookFilterDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<BookFilters>(initialFilters);
  const [filterQuery, setFilterQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const triggerCount = countActiveBookFilters(initialFilters);
  const draftCount = countActiveBookFilters(draft);

  const resultCount = useMemo(
    () => items.filter((item) => matchesBookFilterItem(item, draft)).length,
    [items, draft],
  );

  const facetCounts = useMemo(() => computeBookFacetCounts(items, draft), [items, draft]);

  const normalizedQuery = normalizeFilterText(filterQuery);

  const matchesChoice = (label: string) =>
    !normalizedQuery || normalizeFilterText(label).includes(normalizedQuery);

  const visibleChoices = (title: string, choices: FilterChoice[]) => {
    if (!normalizedQuery) return choices;
    if (normalizeFilterText(title).includes(normalizedQuery)) return choices;
    return choices.filter((choice) => matchesChoice(choice.label));
  };

  const kindChoices: FilterChoice[] = BOOK_KINDS.map((kind) => ({
    value: kind.id,
    label: kind.label,
    count: facetCounts.byKind.find((entry) => entry.kind === kind.id)?.count ?? 0,
  }));

  const subjectChoices: FilterChoice[] = BOOK_SUBJECTS.map((subject) => ({
    value: subject,
    label: subject,
    count: facetCounts.bySubject.find((entry) => entry.subject === subject)?.count ?? 0,
  }));

  const levelChoices: FilterChoice[] = BOOK_LEVELS.map((level) => ({
    value: level,
    label: level,
    count: facetCounts.byLevel.find((entry) => entry.level === level)?.count ?? 0,
  }));

  const visibleKinds = visibleChoices("Type", kindChoices);
  const visibleSubjects = visibleChoices("Matière", subjectChoices);
  const visibleLevels = visibleChoices("Filière", levelChoices);

  const noFilterMatch =
    Boolean(normalizedQuery) &&
    visibleKinds.length === 0 &&
    visibleSubjects.length === 0 &&
    visibleLevels.length === 0;

  const openPanel = () => {
    setDraft(initialFilters);
    setFilterQuery("");
    setOpen(true);
  };

  const closePanel = () => setOpen(false);

  const applyFilters = () => {
    const href = bookFilterHref(draft);
    setOpen(false);
    if (href !== bookFilterHref(initialFilters)) router.push(href);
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
                aria-labelledby="book-filter-title"
                ref={panelRef}
              >
                <div className="paper-filter-head">
                  <span className="paper-filter-head-icon" aria-hidden="true">
                    <Icon name="funnel" />
                  </span>
                  <h2 id="book-filter-title">Filtres</h2>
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

                  {visibleKinds.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Type d’ouvrage</h3>
                      <FilterChoiceGroup
                        groupLabel="Filtrer par type d’ouvrage"
                        choices={visibleKinds}
                        selected={draft.kinds}
                        allLabel="Tous"
                        allCount={facetCounts.totals.kinds}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            kinds: toggleFilterValue(
                              current.kinds,
                              value as BookKind,
                              BOOK_KIND_IDS,
                            ),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, kinds: [] }))}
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
                              value as BookSubject,
                              BOOK_SUBJECTS,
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
                              value as BookLevel,
                              BOOK_LEVELS,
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
                    onClick={() => setDraft(EMPTY_BOOK_FILTERS)}
                    disabled={draftCount === 0}
                  >
                    Tout effacer
                  </button>
                  <button type="button" className="paper-filter-apply" onClick={applyFilters}>
                    {resultCount === 0
                      ? "Voir les résultats"
                      : `Afficher ${resultCount} livre${resultCount > 1 ? "s" : ""}`}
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
