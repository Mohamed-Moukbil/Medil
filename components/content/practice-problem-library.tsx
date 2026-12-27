import Link from "next/link";
import { Icon } from "@/components/icons";
import { PracticeProblemCard } from "./practice-problem-card";
import type { CourseLevel } from "@/lib/content/course-filter-state";
import type { PracticeProblem } from "@/lib/content/practice-types";

const LEVEL_ORDER: readonly CourseLevel[] = ["MPSI", "MP2I", "PCSI", "MP", "MPI", "PSI", "PC"];

const LEVEL_DESCRIPTION: Record<CourseLevel, string> = {
  MPSI: "Problèmes de première année, du calcul au concours",
  MP2I: "Problèmes de première année avec une forte composante informatique",
  PCSI: "Problèmes de première année orientés physique, chimie et maths",
  MP: "Problèmes de deuxième année niveau concours",
  MPI: "Problèmes de deuxième année maths, physique et informatique",
  PSI: "Problèmes de deuxième année physique, SI et maths",
  PC: "Problèmes de deuxième année physique, chimie et maths",
};

function groupProblems(problems: readonly PracticeProblem[], selectedLevels: readonly CourseLevel[]) {
  const groups = new Map<CourseLevel, PracticeProblem[]>();
  for (const problem of problems) {
    const primary =
      selectedLevels.find((level) => problem.levels.includes(level)) ??
      problem.levels.find((level) => LEVEL_ORDER.includes(level)) ??
      problem.levels[0];
    if (!primary) continue;
    const list = groups.get(primary) ?? [];
    list.push(problem);
    groups.set(primary, list);
  }
  return [...groups.entries()].sort(
    (a, b) => LEVEL_ORDER.indexOf(a[0]) - LEVEL_ORDER.indexOf(b[0]),
  );
}

export function PracticeProblemLibrary({
  problems,
  selectedLevels,
  emptyHref = "/problemes",
  savedIds,
}: {
  problems: readonly PracticeProblem[];
  selectedLevels: readonly CourseLevel[];
  emptyHref?: string;
  savedIds?: ReadonlySet<string>;
}) {
  if (problems.length === 0) {
    return (
      <div className="empty-state practice-empty">
        <span className="empty-icon">
          <Icon name="search" />
        </span>
        <h3>Aucun problème ne correspond.</h3>
        <p>
          Essaie une autre source, une autre difficulté ou une autre filière. Les problèmes
          Medil, Troesch, Bibmath, Exo7 et annales sont tous filtrables.
        </p>
        <Link className="btn btn--dark" href={emptyHref}>
          Réinitialiser les filtres <Icon name="arrowRight" />
        </Link>
      </div>
    );
  }

  const groups = groupProblems(problems, selectedLevels);

  return (
    <div className="practice-library">
      {groups.map(([level, items]) => (
        <section className="practice-group" key={level} aria-labelledby={`problems-${level}`}>
          <header className="practice-group-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                {items.length} problème{items.length === 1 ? "" : "s"}
              </p>
              <h2 id={`problems-${level}`}>{level}</h2>
              <p className="practice-group-sub">{LEVEL_DESCRIPTION[level]}</p>
            </div>
            <Link className="practice-group-link" href={`/problemes?level=${level}`}>
              Tous les problèmes {level} <Icon name="arrowRight" />
            </Link>
          </header>
          <div className="practice-grid">
            {items.map((problem, index) => (
              <PracticeProblemCard
                key={problem.id}
                problem={problem}
                index={index}
                initialSaved={savedIds ? savedIds.has(problem.id) : undefined}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
