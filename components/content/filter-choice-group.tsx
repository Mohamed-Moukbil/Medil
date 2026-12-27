"use client";

export type FilterChoice = {
  value: string;
  label: string;
  count: number;
  logo?: string;
  icon?: string;
  mark?: string;
  tone?: "lime" | "sky" | "peach" | "butter" | "mint" | "lilac";
};

export function normalizeFilterText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function toggleFilterValue<T extends string | number>(
  values: T[],
  value: T,
  order: readonly T[],
) {
  const next = new Set(values);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return order.filter((item) => next.has(item));
}

export function FilterChoiceGroup({
  choices,
  selected,
  allLabel,
  allCount,
  showAll = true,
  onToggle,
  onClear,
  groupLabel,
}: {
  choices: FilterChoice[];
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
              ) : choice.icon ? (
                <span className="paper-filter-choice-icon" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={choice.icon} alt="" decoding="async" />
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
