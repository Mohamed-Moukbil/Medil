import Link from "next/link";
import { Icon } from "@/components/icons";
import { PracticeExerciseCard } from "./practice-exercise-card";
import type { CourseLevel } from "@/lib/content/course-filter-state";
import type { PracticeExercise } from "@/lib/content/practice-types";

const LEVEL_ORDER: readonly CourseLevel[] = ["MPSI", "MP2I", "PCSI", "MP", "MPI", "PSI", "PC"];

const LEVEL_DESCRIPTION: Record<CourseLevel, string> = {
  MPSI: "Première année · maths, physique, informatique",
  MP2I: "Première année · maths, physique, informatique renforcée",
  PCSI: "Première année · physique, chimie, maths",
  MP: "Deuxième année · maths et physique",
  MPI: "Deuxième année · maths, physique, informatique",
  PSI: "Deuxième année · physique, sciences de l’ingénieur",
  PC: "Deuxième année · physique, chimie",
};

function groupExercises(exercises: readonly PracticeExercise[], selectedLevels: readonly CourseLevel[]) {
  const groups = new Map<CourseLevel, PracticeExercise[]>();
  for (const exercise of exercises) {
    const primary =
      selectedLevels.find((level) => exercise.levels.includes(level)) ??
      exercise.levels.find((level) => LEVEL_ORDER.includes(level)) ??
      exercise.levels[0];
    if (!primary) continue;
    const list = groups.get(primary) ?? [];
    list.push(exercise);
    groups.set(primary, list);
  }
  return [...groups.entries()].sort(
    (a, b) => LEVEL_ORDER.indexOf(a[0]) - LEVEL_ORDER.indexOf(b[0]),
  );
}

export function PracticeExerciseLibrary({
  exercises,
  selectedLevels,
  emptyHref = "/exercices",
  savedIds,
}: {
  exercises: readonly PracticeExercise[];
  selectedLevels: readonly CourseLevel[];
  emptyHref?: string;
  savedIds?: ReadonlySet<string>;
}) {
  if (exercises.length === 0) {
    return (
      <div className="empty-state practice-empty">
        <span className="empty-icon">
          <Icon name="search" />
        </span>
        <h3>Aucun exercice ne correspond.</h3>
        <p>
          Change de source, de filière, de difficulté ou de chapitre : la banque couvre les
          sept filières et s’aligne sur les chapitres des cours Medil.
        </p>
        <Link className="btn btn--dark" href={emptyHref}>
          Réinitialiser les filtres <Icon name="arrowRight" />
        </Link>
      </div>
    );
  }

  const groups = groupExercises(exercises, selectedLevels);

  return (
    <div className="practice-library">
      {groups.map(([level, items]) => (
        <section className="practice-group" key={level} aria-labelledby={`exercises-${level}`}>
          <header className="practice-group-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                {items.length} exercice{items.length === 1 ? "" : "s"}
              </p>
              <h2 id={`exercises-${level}`}>{level}</h2>
              <p className="practice-group-sub">{LEVEL_DESCRIPTION[level]}</p>
            </div>
            <Link className="practice-group-link" href={`/exercices?level=${level}`}>
              Tous les exercices {level} <Icon name="arrowRight" />
            </Link>
          </header>
          <div className="practice-grid">
            {items.map((exercise, index) => (
              <PracticeExerciseCard
                key={exercise.id}
                exercise={exercise}
                index={index}
                initialSaved={savedIds ? savedIds.has(exercise.id) : undefined}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
