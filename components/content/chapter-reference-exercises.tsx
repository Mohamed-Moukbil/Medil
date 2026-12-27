import Link from "next/link";
import { Icon } from "@/components/icons";
import { PracticeDifficultyBadge, PracticeSourceBadge } from "./practice-badges";
import { exerciseCatalogFilterHref } from "@/lib/content/exercise-catalog-filter";
import {
  getReferenceExercisesForChapter,
} from "@/lib/content/practice-exercises";
import { getReferenceProblemsForChapter } from "@/lib/content/practice-problems";
import type { CourseLevel } from "@/lib/content/course-filter-state";
import type { Subject } from "@/lib/content/taxonomy";

type ChapterReferenceExercisesProps = {
  chapterId: string;
  subject: Subject;
  level: CourseLevel;
  courseLabel?: string;
};

/**
 * Bloc d’entraînement affiché à la fin d’un chapitre de cours.
 *
 * Il rassemble les exercices de référence alignés sur le chapitre (Medil,
 * Henri-IV, Bibmath, Exo7…) et, lorsqu’ils existent, les problèmes associés.
 */
export function ChapterReferenceExercises({
  chapterId,
  subject,
  level,
  courseLabel,
}: ChapterReferenceExercisesProps) {
  const exercises = getReferenceExercisesForChapter(chapterId, { subject, level, limit: 4 });
  const problems = getReferenceProblemsForChapter(chapterId, { subject, level, limit: 2 });

  if (exercises.length === 0 && problems.length === 0) return null;

  const allExercisesHref = exerciseCatalogFilterHref({
    sources: [],
    subjects: [subject],
    levels: [level],
    difficulties: [],
    chapters: [chapterId],
    q: "",
  });

  return (
    <section className="chapter-reference" aria-labelledby="chapter-reference-title">
      <header className="chapter-reference-head">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" /> Exercices de référence
          </p>
          <h2 id="chapter-reference-title">Passe du cours à l’entraînement.</h2>
        </div>
        <p>
          Des exercices sélectionnés pour ce chapitre{level ? ` de ${courseLabel ?? level}` : ""},
          classés par difficulté et reliés aux chapitres du cours.
        </p>
      </header>

      {exercises.length > 0 ? (
        <div className="chapter-reference-list">
          {exercises.map((exercise) => (
            <article className="chapter-reference-item" key={exercise.id}>
              <div className="chapter-reference-item-top">
                <PracticeSourceBadge sourceId={exercise.source} />
                <PracticeDifficultyBadge difficulty={exercise.difficulty} compact />
              </div>
              <h3>
                <Link href={`/exercices/${encodeURIComponent(exercise.id)}`}>
                  {exercise.title}
                </Link>
              </h3>
              <p>{exercise.teaser}</p>
              <div className="chapter-reference-item-foot">
                <span>
                  <Icon name={exercise.kind === "sheet" ? "file" : "clock"} />{" "}
                  {exercise.kind === "sheet" ? "Fiche PDF" : `${exercise.minutes} min`}
                </span>
                <Link href={`/exercices/${encodeURIComponent(exercise.id)}`}>
                  {exercise.kind === "sheet" ? "Ouvrir" : "S’entraîner"} <Icon name="arrowRight" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {problems.length > 0 ? (
        <div className="chapter-reference-problems">
          <p className="chapter-reference-problems-title">
            <Icon name="target" /> Problèmes pour aller plus loin
          </p>
          <div className="chapter-reference-problem-list">
            {problems.map((problem) => (
              <Link
                className="chapter-reference-problem"
                href={`/problemes/${encodeURIComponent(problem.id)}`}
                key={problem.id}
              >
                <span className="chapter-reference-problem-source">
                  {problem.source === "medil" ? "Medil" : problem.origin ?? "Problème"}
                </span>
                <strong>{problem.title}</strong>
                <span className="chapter-reference-problem-meta">
                  {problem.duration} · difficulté {problem.difficulty}/5 <Icon name="arrowRight" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <div className="chapter-reference-actions">
        <Link className="btn btn--dark" href={allExercisesHref}>
          Tous les exercices du chapitre <Icon name="arrowRight" />
        </Link>
        <Link className="btn btn--outline" href={`/problemes?level=${level}`}>
          Problèmes {level} <Icon name="target" />
        </Link>
      </div>
    </section>
  );
}
