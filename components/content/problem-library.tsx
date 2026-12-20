import { ProblemCard } from "./problem-card";
import type { ProblemThemeGroup } from "@/lib/content/troesch-problems";

function themeGroupId(theme: string) {
  return `probleme-theme-${theme
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

/**
 * Bibliothèque des problèmes regroupés par thème, dans l’ordre du sommaire
 * source d’Alain Troesch.
 */
export function ProblemLibrary({ groups }: { groups: ProblemThemeGroup[] }) {
  return (
    <div className="problem-groups">
      {groups.map(({ theme, problems }) => {
        const groupId = themeGroupId(theme);
        return (
          <section className="problem-group" key={theme} aria-labelledby={groupId}>
            <div className="problem-group-head">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  {problems.length} problème{problems.length === 1 ? "" : "s"}
                </p>
                <h2 id={groupId}>{theme}</h2>
              </div>
            </div>
            <div className="problem-grid">
              {problems.map((problem) => (
                <ProblemCard key={problem.id} problem={problem} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
