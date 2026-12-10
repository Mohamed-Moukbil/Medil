import type { Metadata } from "next";
import { getExercises } from "@/lib/content/public";
import { Icon } from "@/components/icons";
import { ExerciseFiltersBar } from "@/components/content/exercise-filters";
import {
  countActiveExerciseFilters,
  matchesExerciseFilterItem,
  parseExerciseFilters,
  type ExerciseFilterItem,
} from "@/lib/content/exercise-filter-state";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const filters = parseExerciseFilters(params);

  return buildMetadata({
    title: "Exercices corrigés de prépa : maths, physique et informatique",
    description:
      "Des exercices exigeants, classés par difficulté et corrigés pas à pas : méthodes, pièges et rédaction pour les concours de prépa scientifique.",
    path: "/exercices",
    noindex: countActiveExerciseFilters(filters) > 0,
  });
}

export default async function ExercisesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters = parseExerciseFilters(params);
  const exercises = await getExercises();

  const items: ExerciseFilterItem[] = exercises.map((exercise) => ({
    subject: exercise.subject,
    level: exercise.level,
  }));
  const filteredCount = items.filter((item) =>
    matchesExerciseFilterItem(item, filters),
  ).length;

  return (
    <>
      <section className="page-hero page-hero--exercises">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Exercices corrigés
            </p>
            <h1>
              Les exercices
              <br />
              <span className="serif-italic">qui font mal.</span>
            </h1>
            <p className="page-hero-description">
              Classés par difficulté, tous corrigés pas à pas. Cherche d’abord, vérifie ensuite.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="target" /> {exercises.length} exercices
              </span>
              <span className="hero-meta-pill">
                <Icon name="checkCircle" /> 100% corrigés
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> Classés par difficulté
              </span>
            </div>
            <div className="page-hero-deco page-hero-deco--sigma" aria-hidden="true">∫</div>
            <div className="page-hero-deco page-hero-deco--stars" aria-hidden="true">
              ★<br />★<br />★
            </div>
          </div>
        </div>
      </section>

      <section className="section exercises-library">
        <div className="container">
          <ExerciseFiltersBar filters={filters} items={items} exerciseCount={filteredCount} />

          {/* La nouvelle structure de la page exercices sera ajoutée ici. */}
        </div>
      </section>
    </>
  );
}
