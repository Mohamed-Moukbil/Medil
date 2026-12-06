import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { CourseCatalog } from "@/components/content/course-catalog";
import { CourseFiltersBar } from "@/components/content/course-filters";
import { CourseSourceCard } from "@/components/content/course-source-card";
import {
  COURSE_PUBLISHED_SOURCES,
  COURSE_SOURCES,
  COURSE_TOTAL_CHAPTERS,
  COURSE_TOTAL_DOCUMENTS,
  countFilteredChapters,
  getCourseCatalogs,
  parseCourseFilters,
} from "@/lib/content/course-library";

export const metadata: Metadata = {
  title: "Cours",
  description:
    "Les cours de maths et de physique du sup, chapitre par chapitre : les polycopiés de Louis-le-Grand et Henri-IV, avec exercices et indications.",
};

const EMPTY_STATES = {
  medil: {
    title: "Les cours Medil arrivent bientôt.",
    text: "Nos propres polycopiés sont en préparation. En attendant, ouvre les cours de Louis-le-Grand ou d’Henri-IV.",
    action: { label: "Voir les cours disponibles", href: "/cours" },
  },
  physique: {
    title: "La physique arrive bientôt.",
    text: "Les cours de maths du sup sont déjà en ligne. La physique sera ajoutée dans un second temps.",
    action: { label: "Voir les cours de maths", href: "/cours?subject=Maths" },
  },
  mismatch: {
    title: "Cette source ne couvre pas ces filtres.",
    text: "Louis-le-Grand propose les maths en MP2I, Henri-IV les maths en MPSI. Change de matière, de niveau ou de source.",
    action: { label: "Réinitialiser les filtres", href: "/cours" },
  },
  generic: {
    title: "Aucun cours ne correspond.",
    text: "Change de matière, de niveau ou de source pour retrouver les polycopiés disponibles.",
    action: { label: "Réinitialiser les filtres", href: "/cours" },
  },
} as const;

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters = parseCourseFilters(params);
  const catalogs = getCourseCatalogs(filters);
  const chapterCount = countFilteredChapters(filters);

  const emptyState =
    filters.source === "medil"
      ? EMPTY_STATES.medil
      : filters.subject === "Physique"
        ? EMPTY_STATES.physique
        : filters.source
          ? EMPTY_STATES.mismatch
          : EMPTY_STATES.generic;

  return (
    <>
      <section className="page-hero page-hero--courses">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Cours · Sup
            </p>
            <h1>
              Les cours des meilleures
              <br />
              <span className="serif-italic">prépas.</span>
            </h1>
            <p className="page-hero-description">
              Les polycopiés de Louis-le-Grand et Henri-IV, chapitre par chapitre. Cours, exercices et
              indications : tout est là, sans résumé qui passe à côté de l’essentiel.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="book" /> {COURSE_TOTAL_CHAPTERS} chapitres
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> {COURSE_TOTAL_DOCUMENTS} PDF
              </span>
              <span className="hero-meta-pill">
                <Icon name="users" /> {COURSE_PUBLISHED_SOURCES.length} prépas
              </span>
              <span className="hero-meta-pill">
                <Icon name="clock" /> Spé bientôt
              </span>
            </div>
            <div className="page-hero-deco page-hero-deco--book" aria-hidden="true">
              ∑
            </div>
            <div className="page-hero-deco page-hero-deco--atom" aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="course-sources-section">
        <div className="container">
          <div className="course-sources-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Les sources
              </p>
              <h2>Choisis ton cours.</h2>
            </div>
            <p>
              Trois bibliothèques, un même niveau d’exigence. Clique sur une source pour filtrer,
              reclique dessus pour tout afficher.
            </p>
          </div>
          <div className="course-source-grid">
            {COURSE_SOURCES.map((source) => (
              <CourseSourceCard key={source.id} source={source} filters={filters} />
            ))}
          </div>
        </div>
      </section>

      <section className="section course-library-section">
        <div className="container">
          <CourseFiltersBar filters={filters} chapterCount={chapterCount} />

          {catalogs.length > 0 ? (
            <div className="course-catalog-list">
              {catalogs.map((source) => (
                <CourseCatalog key={source.id} source={source} />
              ))}
            </div>
          ) : (
            <div className="empty-state course-empty">
              <span className="empty-icon">
                <Icon name="book" />
              </span>
              <h3>{emptyState.title}</h3>
              <p>{emptyState.text}</p>
              <Link className="btn btn--dark" href={emptyState.action.href}>
                {emptyState.action.label}
              </Link>
            </div>
          )}

          <div className="course-next-note">
            <span className="course-next-icon">
              <Icon name="clock" />
            </span>
            <div>
              <strong>La spé arrive après.</strong>
              <span>MP, MPI, PC et PSI seront ajoutés dans un second temps.</span>
            </div>
            <span className="course-next-pill">Bientôt</span>
          </div>

          <div className="library-footer reveal">
            <div className="library-footer-icon">
              <Icon name="sparkles" />
            </div>
            <div>
              <h3>Un cours te manque ?</h3>
              <p>Dis-nous ce qui bloque. Les prochains chapitres sont choisis avec la communauté.</p>
            </div>
            <Link className="btn btn--outline" href="/forum">
              Proposer un cours <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
