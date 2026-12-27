import Link from "next/link";
import { Icon } from "@/components/icons";
import type { CourseLevel } from "@/lib/content/course-filter-state";
import { PRACTICE_EXERCISES } from "@/lib/content/practice-exercises";
import { PRACTICE_PROBLEMS } from "@/lib/content/practice-problems";

type ParcoursMode = "exercices" | "problemes" | "concours";

type ParcoursConfig = {
  level: CourseLevel;
  title: string;
  subtitle: string;
  courses: { label: string; href: string }[];
  paperTrack: string | null;
};

const PARCOURS: readonly ParcoursConfig[] = [
  {
    level: "MPSI",
    title: "MPSI",
    subtitle: "Maths renforcées, physique-chimie, informatique",
    courses: [
      { label: "Maths", href: "/cours/maths-mpsi-mp2i" },
      { label: "Physique-chimie", href: "/cours/physique-chimie-mpsi" },
      { label: "Informatique", href: "/cours/informatique-mpsi-pcsi" },
    ],
    paperTrack: null,
  },
  {
    level: "PCSI",
    title: "PCSI",
    subtitle: "Physique, chimie et maths",
    courses: [
      { label: "Maths", href: "/cours/maths-pcsi" },
      { label: "Physique-chimie", href: "/cours/physique-chimie-pcsi" },
      { label: "Informatique", href: "/cours/informatique-mpsi-pcsi" },
    ],
    paperTrack: null,
  },
  {
    level: "MP",
    title: "MP / MP*",
    subtitle: "Maths et physique, niveau concours",
    courses: [
      { label: "Maths", href: "/cours/maths-mp" },
      { label: "Physique", href: "/cours/physique-mp" },
      { label: "Informatique", href: "/cours/informatique-mp" },
    ],
    paperTrack: "MP",
  },
  {
    level: "PSI",
    title: "PSI / PSI*",
    subtitle: "Physique, sciences de l’ingénieur et maths",
    courses: [
      { label: "Maths", href: "/cours/maths-psi" },
      { label: "Physique", href: "/cours/physique-psi" },
      { label: "Informatique", href: "/cours/informatique-psi" },
    ],
    paperTrack: "PSI",
  },
  {
    level: "MP2I",
    title: "MP2I",
    subtitle: "Maths, physique et informatique renforcée",
    courses: [
      { label: "Maths", href: "/cours/maths-mpsi-mp2i" },
      { label: "Physique-chimie", href: "/cours/physique-chimie-mp2i" },
      { label: "Informatique", href: "/cours/informatique-mp2i" },
    ],
    paperTrack: null,
  },
  {
    level: "MPI",
    title: "MPI / MPI*",
    subtitle: "Maths, physique et informatique",
    courses: [
      { label: "Maths", href: "/cours/maths-mpi" },
      { label: "Physique", href: "/cours/physique-mpi" },
      { label: "Informatique", href: "/cours/informatique-mpi" },
    ],
    paperTrack: "MPI",
  },
  {
    level: "PC",
    title: "PC / PC*",
    subtitle: "Physique, chimie et maths",
    courses: [
      { label: "Maths", href: "/cours/maths-pc" },
      { label: "Physique", href: "/cours/physique-pc" },
      { label: "Informatique", href: "/cours/informatique-pc" },
    ],
    paperTrack: "PC",
  },
];

export function PracticeParcours({
  mode,
  paperCounts,
}: {
  mode: ParcoursMode;
  paperCounts?: Record<string, number>;
}) {
  return (
    <section className="practice-parcours reveal" aria-labelledby="practice-parcours-title">
      <div className="practice-parcours-head">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" /> Parcours alignés sur les cours
          </p>
          <h2 id="practice-parcours-title">Choisis ta filière, on garde le fil.</h2>
        </div>
        <p>
          Chaque filière renvoie à ses cours Medil et à sa banque d’entraînement. Les exercices
          et problèmes sont rattachés aux chapitres : tu passes du cours à la pratique sans
          chercher où tu es.
        </p>
      </div>

      <div className="practice-parcours-grid">
        {PARCOURS.map((parcours) => {
          const exerciseCount = PRACTICE_EXERCISES.filter((exercise) =>
            exercise.levels.includes(parcours.level),
          ).length;
          const problemCount = PRACTICE_PROBLEMS.filter((problem) =>
            problem.levels.includes(parcours.level),
          ).length;
          const paperCount = parcours.paperTrack
            ? (paperCounts?.[parcours.paperTrack] ?? 0)
            : null;
          const href =
            mode === "exercices"
              ? `/exercices?level=${parcours.level}`
              : mode === "problemes"
                ? `/problemes?level=${parcours.level}`
                : parcours.paperTrack
                  ? `/concours?track=${parcours.paperTrack}`
                  : `/concours`;

          return (
            <article className="practice-parcours-card" key={parcours.level}>
              <div className="practice-parcours-card-top">
                <span className="practice-parcours-level">{parcours.title}</span>
                <span className="practice-parcours-count">
                  {mode === "exercices"
                    ? `${exerciseCount} exo${exerciseCount === 1 ? "" : "s"}`
                    : mode === "problemes"
                      ? `${problemCount} problème${problemCount === 1 ? "" : "s"}`
                      : paperCount !== null
                        ? `${paperCount} annales`
                        : "Cours + annales"}
                </span>
              </div>
              <p>{parcours.subtitle}</p>
              <div className="practice-parcours-courses">
                {parcours.courses.map((course) => (
                  <Link href={course.href} key={course.href}>
                    <Icon name="book" /> {course.label}
                  </Link>
                ))}
              </div>
              <div className="practice-parcours-actions">
                <Link className="practice-parcours-main-link" href={href}>
                  {mode === "exercices"
                    ? "Voir les exercices"
                    : mode === "problemes"
                      ? "Voir les problèmes"
                      : "Voir les annales"}{" "}
                  <Icon name="arrowRight" />
                </Link>
                {mode !== "exercices" ? (
                  <Link href={`/exercices?level=${parcours.level}`}>Exercices</Link>
                ) : null}
                {mode !== "problemes" ? (
                  <Link href={`/problemes?level=${parcours.level}`}>Problèmes</Link>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
