import Link from "next/link";
import { Icon } from "@/components/icons";
import { getPaperSchoolLogo } from "@/lib/content/schools";
import {
  computePaperFacetCounts,
  paperFilterHref,
  type PaperFilterItem,
  type PaperFilterState,
} from "@/lib/content/paper-filters";
import type { Subject } from "@/lib/content/taxonomy";

type PaperQuickFiltersProps = {
  items: PaperFilterItem[];
  filters: PaperFilterState;
  schools: readonly string[];
  subjects: readonly Subject[];
  tracks: readonly string[];
  years: readonly number[];
};

type QuickChipProps = {
  href: string;
  label: string;
  count: number;
  active: boolean;
  logo?: string;
};

function QuickChip({ href, label, count, active, logo }: QuickChipProps) {
  const dimmed = count === 0 && !active;
  return (
    <Link
      className={`paper-quick-chip ${active ? "is-active" : ""} ${dimmed ? "is-zero" : ""}`}
      href={href}
      aria-current={active ? "true" : undefined}
    >
      {logo ? (
        <span className="paper-quick-logo" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element -- logos statiques de public/logos */}
          <img src={logo} alt="" width={18} height={18} decoding="async" />
        </span>
      ) : null}
      <span>{label}</span>
      <span className="paper-quick-count">{count}</span>
    </Link>
  );
}

function nextSingleSelection<T>(current: readonly T[], value: T): T[] {
  return current.length === 1 && current[0] === value ? [] : [value];
}

/**
 * Accès rapide de la banque de concours.
 *
 * Un clic sur un concours, une matière, une filière ou une session filtre la
 * liste directement par l’URL (liens serveur, partageables et accessibles).
 * Chaque rangée fonctionne comme un choix unique ; le panneau « Filtres »
 * reste disponible pour croiser plusieurs valeurs d’une même facette.
 */
export function PaperQuickFilters({
  items,
  filters,
  schools,
  subjects,
  tracks,
  years,
}: PaperQuickFiltersProps) {
  const counts = computePaperFacetCounts(items, filters);
  const hasTracks = tracks.length > 0;
  const hasYears = years.length > 0;

  return (
    <section className="paper-quick reveal" aria-labelledby="paper-quick-title">
      <div className="paper-quick-head">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" /> Accès rapide
          </p>
          <h2 id="paper-quick-title">Trouve ton sujet en deux clics.</h2>
        </div>
        <p>
          Filtre directement par concours, matière, filière ou session. Pour croiser
          plusieurs choix dans une même famille, ouvre le panneau « Filtres ».
        </p>
      </div>

      <div className="paper-quick-rows">
        <div className="paper-quick-row" role="group" aria-labelledby="quick-school-label">
          <span className="paper-quick-label" id="quick-school-label">
            Concours
          </span>
          <div className="paper-quick-chips">
            <QuickChip
              href={paperFilterHref({ ...filters, schools: [] })}
              label="Tous"
              count={counts.schools.total}
              active={filters.schools.length === 0}
            />
            {schools.map((school) => (
              <QuickChip
                key={school}
                href={paperFilterHref({
                  ...filters,
                  schools: nextSingleSelection(filters.schools, school),
                })}
                label={school}
                count={counts.schools.counts[school] ?? 0}
                active={filters.schools.includes(school)}
                logo={getPaperSchoolLogo(school) ?? undefined}
              />
            ))}
          </div>
        </div>

        <div className="paper-quick-row" role="group" aria-labelledby="quick-subject-label">
          <span className="paper-quick-label" id="quick-subject-label">
            Matière
          </span>
          <div className="paper-quick-chips">
            <QuickChip
              href={paperFilterHref({ ...filters, subjects: [] })}
              label="Toutes"
              count={counts.subjects.total}
              active={filters.subjects.length === 0}
            />
            {subjects.map((subject) => (
              <QuickChip
                key={subject}
                href={paperFilterHref({
                  ...filters,
                  subjects: nextSingleSelection(filters.subjects, subject),
                })}
                label={subject}
                count={counts.subjects.counts[subject] ?? 0}
                active={filters.subjects.includes(subject)}
              />
            ))}
          </div>
        </div>

        {hasTracks ? (
          <div className="paper-quick-row" role="group" aria-labelledby="quick-track-label">
            <span className="paper-quick-label" id="quick-track-label">
              Filière
            </span>
            <div className="paper-quick-chips">
              <QuickChip
                href={paperFilterHref({ ...filters, tracks: [] })}
                label="Toutes"
                count={counts.tracks.total}
                active={filters.tracks.length === 0}
              />
              {tracks.map((track) => (
                <QuickChip
                  key={track}
                  href={paperFilterHref({
                    ...filters,
                    tracks: nextSingleSelection(filters.tracks, track),
                  })}
                  label={track}
                  count={counts.tracks.counts[track] ?? 0}
                  active={filters.tracks.includes(track)}
                />
              ))}
            </div>
          </div>
        ) : null}

        {hasYears ? (
          <div className="paper-quick-row" role="group" aria-labelledby="quick-year-label">
            <span className="paper-quick-label" id="quick-year-label">
              Session
            </span>
            <div className="paper-quick-chips">
              <QuickChip
                href={paperFilterHref({ ...filters, years: [] })}
                label="Toutes"
                count={counts.years.total}
                active={filters.years.length === 0}
              />
              {years.map((year) => (
                <QuickChip
                  key={year}
                  href={paperFilterHref({
                    ...filters,
                    years: nextSingleSelection(filters.years, year),
                  })}
                  label={String(year)}
                  count={counts.years.counts[String(year)] ?? 0}
                  active={filters.years.includes(year)}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <p className="paper-quick-foot">
        <Icon name="funnel" />
        Les compteurs tiennent compte des autres filtres actifs
        {filters.q ? ` et de la recherche « ${filters.q} »` : ""}.
      </p>
    </section>
  );
}
