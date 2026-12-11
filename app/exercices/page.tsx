import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ExerciseFiltersBar } from "@/components/content/exercise-filters";
import { HenriIvExerciseLibrary } from "@/components/content/henri-iv-exercise-library";
import { HENRI_IV_EXERCISE_SHEETS } from "@/lib/content/henri-iv-exercises";
import {
  countActiveExerciseFilters,
  matchesExerciseFilterItem,
  parseExerciseFilters,
} from "@/lib/content/exercise-filter-state";
import {
  getExerciseFilterItems,
  getFilteredHenriIvSheets,
  isMedilOnly,
} from "@/lib/content/exercise-library";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const filters = parseExerciseFilters(params);

  return buildMetadata({
    title: "Exercices de prépa : fiches Henri-IV et exercices Medil",
    description:
      "Les fiches d’exercices de Christophe Bertault (Henri-IV) rattachées aux chapitres du cours Medil de maths MPSI / MP2I, filtrables par source, matière et filière. Les exercices corrigés Medil arrivent bientôt.",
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
  const items = getExerciseFilterItems();
  const filteredCount = items.filter((item) =>
    matchesExerciseFilterItem(item, filters),
  ).length;
  const sheets = getFilteredHenriIvSheets(filters);
  const medilOnly = isMedilOnly(filters);

  return (
    <>
      <section className="page-hero page-hero--exercises">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Exercices · Sup
            </p>
            <h1>
              Les exercices
              <br />
              <span className="serif-italic">qui font mal.</span>
            </h1>
            <p className="page-hero-description">
              Les fiches d’Henri-IV, chapitre par chapitre du cours Medil de maths MPSI / MP2I,
              avec énoncés et indications officiels en PDF. Filtre par source, matière et filière
              pour tomber directement sur le cours qui t’intéresse.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="file" /> {HENRI_IV_EXERCISE_SHEETS.length} fiches Henri-IV
              </span>
              <span className="hero-meta-pill">
                <Icon name="target" /> 2 sources
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> Maths MPSI · MP2I
              </span>
              <span className="hero-meta-pill">
                <Icon name="lightbulb" /> Énoncés + indications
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

          {sheets.length > 0 ? (
            <HenriIvExerciseLibrary sheets={sheets} />
          ) : medilOnly ? (
            <div className="empty-state exercise-medil-empty">
              <span className="empty-icon">
                <Icon name="target" />
              </span>
              <h3>Les exercices Medil arrivent bientôt.</h3>
              <p>
                Des exercices corrigés pas à pas, écrits pour le programme Medil de maths MPSI /
                MP2I, avec méthodes, pièges et rédaction. La bibliothèque est en préparation.
              </p>
              <Link className="btn btn--dark" href="/cours/maths-mpsi-mp2i">
                Réviser le cours en attendant <Icon name="arrowRight" />
              </Link>
            </div>
          ) : (
            <div className="empty-state exercise-medil-empty">
              <span className="empty-icon">
                <Icon name="search" />
              </span>
              <h3>Aucun exercice ne correspond.</h3>
              <p>
                Change de source, de matière ou de filière : les fiches sont rattachées aux cours
                Medil qu’elles traitent.
              </p>
              <Link className="btn btn--dark" href="/exercices">
                Réinitialiser les filtres <Icon name="arrowRight" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
