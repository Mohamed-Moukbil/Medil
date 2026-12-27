import Link from "next/link";
import { Icon } from "@/components/icons";
import { PracticeExerciseCard } from "./practice-exercise-card";
import type { CourseLevel } from "@/lib/content/course-filter-state";
import { getPracticeExercisesForCourse } from "@/lib/content/practice-exercises";
import type { Subject } from "@/lib/content/taxonomy";

export function CourseReferenceExercises({
  subject,
  level,
  courseTitle,
}: {
  subject: Subject;
  level: CourseLevel;
  courseTitle: string;
}) {
  const exercises = getPracticeExercisesForCourse(subject, level, 4);
  if (exercises.length === 0) return null;

  return (
    <section className="chapter-reference" aria-labelledby="course-reference-title">
      <header className="chapter-reference-head">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" /> Exercices de référence
          </p>
          <h2 id="course-reference-title">S’entraîner sur « {courseTitle} ».</h2>
        </div>
        <p>
          Une sélection d’exercices {subject} {level}, alignés sur le cours et classés par
          difficulté.
        </p>
      </header>
      <div className="practice-grid">
        {exercises.map((exercise, index) => (
          <PracticeExerciseCard key={exercise.id} exercise={exercise} index={index} />
        ))}
      </div>
      <div className="chapter-reference-actions">
        <Link
          className="btn btn--dark"
          href={`/exercices?subject=${encodeURIComponent(subject)}&level=${encodeURIComponent(level)}`}
        >
          Tous les exercices {level} <Icon name="arrowRight" />
        </Link>
      </div>
    </section>
  );
}
