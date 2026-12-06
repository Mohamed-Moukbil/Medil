"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Icon, type IconName } from "@/components/icons";
import type { Subject } from "@/lib/content/taxonomy";
import { PAPER_SCHOOL_TONE, getPaperSchoolLogo } from "@/lib/content/schools";
import {
  EMPTY_PAPER_FILTERS,
  countActivePaperFilters,
  matchesPaperFilters,
  normalizeFilterText,
  paperFilterHref,
  type PaperFilterItem,
  type PaperFilterState,
} from "@/lib/content/paper-filters";

type PaperFilterDialogProps = {
  items: PaperFilterItem[];
  schools: readonly string[];
  subjects: readonly Subject[];
  tracks: readonly string[];
  initialFilters: PaperFilterState;
};

type Choice = {
  value: string;
  label: string;
  count: number;
};

type Facet = "schools" | "subjects" | "tracks" | "years";

type QuickFilter = {
  key: string;
  label: string;
  icon: IconName;
  tone: string;
  logo?: string;
  active: boolean;
  onClick: () => void;
};

function toggleValue<T extends string | number>(values: T[], value: T, order: readonly T[]) {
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
  years = false,
  onToggle,
  onClear,
  groupLabel,
}: {
  choices: Choice[];
  selected: string[];
  allLabel: string;
  allCount: number;
  showAll?: boolean;
  years?: boolean;
  onToggle: (value: string) => void;
  onClear: () => void;
  groupLabel: string;
}) {
  return (
    <div
      className={`paper-filter-choices ${years ? "paper-filter-choices--years" : ""}`}
      role="group"
      aria-label={groupLabel}
    >
      {showAll ? (
        <button
          type="button"
          className={`paper-filter-choice ${selected.length === 0 ? "is-active" : ""}`}
          aria-pressed={selected.length === 0}
          onClick={onClear}
        >
          <span>{allLabel}</span>
          {years ? null : <span className="paper-filter-choice-count">{allCount}</span>}
        </button>
      ) : null}
      {choices.map((choice) => {
        const active = selected.includes(choice.value);
        return (
          <button
            key={choice.value}
            type="button"
            className={`paper-filter-choice ${active ? "is-active" : ""} ${years ? "paper-filter-choice--year" : ""} ${
              choice.count === 0 && !active ? "is-zero" : ""
            }`}
            aria-pressed={active}
            onClick={() => onToggle(choice.value)}
          >
            <span>{choice.label}</span>
            {years ? null : <span className="paper-filter-choice-count">{choice.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Panneau de filtres de la banque de concours.
 *
 * Les choix sont faits en local puis appliqués d'un bloc depuis le bouton du
 * bas, comme une feuille de filtres mobile. L'URL reste la source de vérité
 * pour le rendu serveur, la pagination et les liens partageables.
 */
export function PaperFilterDialog({
  items,
  schools,
  subjects,
  tracks,
  initialFilters,
}: PaperFilterDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<PaperFilterState>(initialFilters);
  const [filterQuery, setFilterQuery] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const triggerCount = countActivePaperFilters(initialFilters);
  const draftCount = countActivePaperFilters(draft);

  const years = useMemo(() => {
    const unique = new Set(items.map((item) => item.year));
    return [...unique].sort((a, b) => b - a);
  }, [items]);

  const recentYears = years.slice(0, 2);
  const recentActive = recentYears.length > 0 && recentYears.every((year) => draft.years.includes(year));

  const resultCount = useMemo(
    () => items.filter((item) => matchesPaperFilters(item, draft)).length,
    [items, draft],
  );

  const facetCounts = useMemo(() => {
    const without = (facet: Facet): PaperFilterState => {
      switch (facet) {
        case "schools":
          return { ...draft, schools: [] };
        case "subjects":
          return { ...draft, subjects: [] };
        case "tracks":
          return { ...draft, tracks: [] };
        case "years":
          return { ...draft, years: [] };
      }
    };

    function countFacet<T extends string | number>(
      base: PaperFilterState,
      pick: (item: PaperFilterItem) => T | null,
    ) {
      const counts = new Map<T, number>();
      let total = 0;

      for (const item of items) {
        if (!matchesPaperFilters(item, base)) continue;
        total += 1;
        const value = pick(item);
        if (value === null) continue;
        counts.set(value, (counts.get(value) ?? 0) + 1);
      }

      return { counts, total };
    }

    return {
      schools: countFacet(without("schools"), (item) => item.school),
      subjects: countFacet(without("subjects"), (item) => item.subject),
      tracks: countFacet(without("tracks"), (item) => item.track),
      years: countFacet(without("years"), (item) => item.year),
    };
  }, [items, draft]);

  const normalizedQuery = normalizeFilterText(filterQuery);

  const matchesChoice = (label: string) =>
    !normalizedQuery || normalizeFilterText(label).includes(normalizedQuery);

  const visibleChoices = (title: string, choices: Choice[]) => {
    if (!normalizedQuery) return choices;
    if (normalizeFilterText(title).includes(normalizedQuery)) return choices;
    return choices.filter((choice) => matchesChoice(choice.label));
  };

  const schoolChoices: Choice[] = schools.map((school) => ({
    value: school,
    label: school,
    count: facetCounts.schools.counts.get(school) ?? 0,
  }));

  const subjectChoices: Choice[] = subjects.map((subject) => ({
    value: subject,
    label: subject,
    count: facetCounts.subjects.counts.get(subject) ?? 0,
  }));

  const trackChoices: Choice[] = tracks.map((track) => ({
    value: track,
    label: track,
    count: facetCounts.tracks.counts.get(track) ?? 0,
  }));

  const yearChoices: Choice[] = years.map((year) => ({
    value: String(year),
    label: String(year),
    count: facetCounts.years.counts.get(year) ?? 0,
  }));

  const visibleSchools = visibleChoices("Concours", schoolChoices);
  const visibleSubjects = visibleChoices("Matière", subjectChoices);
  const visibleTracks = visibleChoices("Filière", trackChoices);
  const visibleYears = visibleChoices("Année", yearChoices);
  const hasCorrections = items.some((item) => item.correction);
  const showCorrectedSection =
    hasCorrections &&
    (!normalizedQuery ||
      normalizeFilterText("Contenu").includes(normalizedQuery) ||
      normalizeFilterText("Avec corrigé").includes(normalizedQuery));

  const noFilterMatch =
    Boolean(normalizedQuery) &&
    visibleSchools.length === 0 &&
    visibleSubjects.length === 0 &&
    visibleTracks.length === 0 &&
    visibleYears.length === 0 &&
    !showCorrectedSection;

  const quickFilters: QuickFilter[] = [];

  if (hasCorrections) {
    quickFilters.push({
      key: "corrected",
      label: "Avec corrigé",
      icon: "checkCircle",
      tone: "lime",
      active: draft.corrected,
      onClick: () => setDraft((current) => ({ ...current, corrected: !current.corrected })),
    });
  }

  if (schools.includes("X/ENS")) {
    quickFilters.push({
      key: "school-x-ens",
      label: "X/ENS",
      icon: "trophy",
      tone: PAPER_SCHOOL_TONE["X/ENS"],
      logo: getPaperSchoolLogo("X/ENS") ?? undefined,
      active: draft.schools.includes("X/ENS"),
      onClick: () =>
        setDraft((current) => ({ ...current, schools: toggleValue(current.schools, "X/ENS", schools) })),
    });
  }

  if (schools.includes("CCINP")) {
    quickFilters.push({
      key: "school-ccinp",
      label: "CCINP",
      icon: "file",
      tone: PAPER_SCHOOL_TONE.CCINP,
      logo: getPaperSchoolLogo("CCINP") ?? undefined,
      active: draft.schools.includes("CCINP"),
      onClick: () =>
        setDraft((current) => ({ ...current, schools: toggleValue(current.schools, "CCINP", schools) })),
    });
  }

  if (recentYears.length > 0) {
    quickFilters.push({
      key: "recent",
      label: "Sessions récentes",
      icon: "calendar",
      tone: "peach",
      active: recentActive,
      onClick: () =>
        setDraft((current) => {
          const allRecent = recentYears.every((year) => current.years.includes(year));
          const next = new Set(current.years);
          for (const year of recentYears) {
            if (allRecent) next.delete(year);
            else next.add(year);
          }
          return { ...current, years: years.filter((year) => next.has(year)) };
        }),
    });
  }

  const openPanel = () => {
    setDraft(initialFilters);
    setFilterQuery("");
    setOpen(true);
  };

  const closePanel = () => setOpen(false);

  const applyFilters = () => {
    const href = paperFilterHref(draft);
    setOpen(false);
    if (href !== paperFilterHref(initialFilters)) router.push(href);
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
                aria-labelledby="paper-filter-title"
                ref={panelRef}
              >
                <div className="paper-filter-head">
                  <span className="paper-filter-head-icon" aria-hidden="true">
                    <Icon name="funnel" />
                  </span>
                  <h2 id="paper-filter-title">Filtres</h2>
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

                  {!normalizedQuery && quickFilters.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Recommandés pour toi</h3>
                      <div className="paper-filter-quick">
                        {quickFilters.map((quickFilter) => (
                          <button
                            key={quickFilter.key}
                            type="button"
                            className={`paper-filter-quick-card ${quickFilter.active ? "is-active" : ""}`}
                            aria-pressed={quickFilter.active}
                            onClick={quickFilter.onClick}
                          >
                            <span
                              className={`quick-filter-icon quick-filter-icon--${quickFilter.tone} ${
                                quickFilter.logo ? "quick-filter-icon--logo" : ""
                              }`}
                            >
                              {quickFilter.logo ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  className="quick-filter-logo"
                                  src={quickFilter.logo}
                                  alt=""
                                  width={64}
                                  height={64}
                                  decoding="async"
                                />
                              ) : (
                                <Icon name={quickFilter.icon} />
                              )}
                            </span>
                            <span className="quick-filter-label">{quickFilter.label}</span>
                            {quickFilter.active ? (
                              <span className="quick-filter-check" aria-hidden="true">
                                <Icon name="check" />
                              </span>
                            ) : null}
                          </button>
                        ))}
                      </div>
                    </section>
                  ) : null}

                  {visibleSchools.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Concours</h3>
                      <ChoiceGroup
                        groupLabel="Filtrer par concours"
                        choices={visibleSchools}
                        selected={draft.schools}
                        allLabel="Tous"
                        allCount={facetCounts.schools.total}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            schools: toggleValue(current.schools, value, schools),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, schools: [] }))}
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
                        allCount={facetCounts.subjects.total}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            subjects: toggleValue(current.subjects, value as Subject, subjects),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, subjects: [] }))}
                      />
                    </section>
                  ) : null}

                  {visibleTracks.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Filière</h3>
                      <ChoiceGroup
                        groupLabel="Filtrer par filière"
                        choices={visibleTracks}
                        selected={draft.tracks}
                        allLabel="Toutes"
                        allCount={facetCounts.tracks.total}
                        showAll={!normalizedQuery}
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            tracks: toggleValue(current.tracks, value, tracks),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, tracks: [] }))}
                      />
                    </section>
                  ) : null}

                  {visibleYears.length > 0 ? (
                    <section className="paper-filter-section">
                      <h3>Année</h3>
                      <ChoiceGroup
                        groupLabel="Filtrer par année"
                        choices={visibleYears}
                        selected={draft.years.map(String)}
                        allLabel="Toutes"
                        allCount={facetCounts.years.total}
                        showAll={!normalizedQuery}
                        years
                        onToggle={(value) =>
                          setDraft((current) => ({
                            ...current,
                            years: toggleValue(
                              current.years,
                              Number.parseInt(value, 10),
                              years,
                            ),
                          }))
                        }
                        onClear={() => setDraft((current) => ({ ...current, years: [] }))}
                      />
                    </section>
                  ) : null}

                  {showCorrectedSection ? (
                    <section className="paper-filter-section">
                      <h3>Contenu</h3>
                      <button
                        type="button"
                        className={`paper-filter-switch ${draft.corrected ? "is-on" : ""}`}
                        role="switch"
                        aria-checked={draft.corrected}
                        onClick={() => setDraft((current) => ({ ...current, corrected: !current.corrected }))}
                      >
                        <span>
                          <strong>Avec corrigé</strong>
                          <small>Uniquement les sujets accompagnés d’une correction.</small>
                        </span>
                        <span className="filter-switch-track" aria-hidden="true">
                          <span />
                        </span>
                      </button>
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
                    onClick={() => setDraft(EMPTY_PAPER_FILTERS)}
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
                      ? "Aucun sujet"
                      : `Afficher ${formattedCount} sujet${resultCount > 1 ? "s" : ""}`}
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
