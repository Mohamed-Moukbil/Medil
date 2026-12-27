import Link from "next/link";
import { Icon } from "@/components/icons";
import { SaveButton } from "@/components/save-button";
import { Tex } from "@/components/tex";
import {
  PracticeAlignedCourse,
  PracticeDifficultyBadge,
  PracticeLevelChips,
  PracticeSourceBadge,
} from "./practice-badges";
import type { PracticeExercise } from "@/lib/content/practice-types";

export function PracticeExerciseCard({
  exercise,
  index = 0,
  initialSaved,
}: {
  exercise: PracticeExercise;
  index?: number;
  initialSaved?: boolean;
}) {
  const isSheet = exercise.kind === "sheet";

  return (
    <article className="practice-card practice-card--exercise reveal" data-exercise-id={exercise.id}>
      <div className="practice-card-top">
        <PracticeSourceBadge sourceId={exercise.source} />
        <div className="practice-card-top-actions">
          <PracticeDifficultyBadge difficulty={exercise.difficulty} />
          <SaveButton
            itemType="exercise"
            itemId={exercise.id}
            title={exercise.title}
            className="icon-button practice-card-save"
            initialSaved={initialSaved}
          />
        </div>
      </div>

      <div className="practice-card-heading">
        <span className="practice-card-index">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <div className="practice-card-meta">
            <span>{exercise.subject}</span>
            <PracticeLevelChips levels={exercise.levels} />
          </div>
          <h3>
            <Link href={`/exercices/${encodeURIComponent(exercise.id)}`}>{exercise.title}</Link>
          </h3>
        </div>
      </div>

      <p className="practice-card-teaser">{exercise.teaser}</p>

      {exercise.equation ? (
        <div className="practice-card-equation">
          <Tex expression={exercise.equation} display />
        </div>
      ) : null}

      <div className="practice-card-tags">
        {(exercise.tags ?? []).slice(0, 3).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <PracticeAlignedCourse
        subject={exercise.subject}
        levels={exercise.levels}
        chapters={exercise.chapters}
        compact
      />

      <div className="practice-card-footer">
        <span className="practice-card-time">
          <Icon name={isSheet ? "file" : "clock"} />
          {isSheet ? "Fiche PDF + indications" : `${exercise.minutes} min`}
        </span>
        <Link className="practice-card-cta" href={`/exercices/${encodeURIComponent(exercise.id)}`}>
          {isSheet ? "Ouvrir la fiche" : "Voir l’exercice"} <Icon name="arrowRight" />
        </Link>
      </div>
    </article>
  );
}
