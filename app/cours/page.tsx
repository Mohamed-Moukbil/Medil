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
  countActiveCourseFilters,
  countFilteredChapters,
  getCourseCatalogs,
  parseCourseFilters,
} from "@/lib/content/course-library";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const filters = parseCourseFilters(params);
  const noindex = countActiveCourseFilters(filters) > 0;

  return buildMetadata({
    title: "Cours de prépa : maths, physique et informatique",
    description:
      "Le cours Medil de maths MPSI / MP2I et PCSI, de physique-chimie MPSI, MP2I et PCSI, les polycopiés de Louis-le-Grand et Henri-IV, et les programmes officiels de toutes les filières scientifiques.",
    path: "/cours",
    noindex,
  });
}

const EMPTY_COURSE_STATE = {
  title: "Aucun cours ne correspond.",
  text: "Change de source, de matière ou de niveau pour retrouver les polycopiés et les programmes officiels.",
  action: { label: "Réinitialiser les filtres", href: "/cours" },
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
              Les cours Medil de maths MPSI / MP2I et PCSI, de physique-chimie MPSI, MP2I et PCSI,
              d’informatique MPSI / PCSI et MP2I, les polycopiés de Louis-le-Grand et Henri-IV, et
              les programmes officiels de toutes les filières scientifiques, du sup à la spé. Des
              documents complets, sans résumé qui passe à côté de l’essentiel.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="book" /> {COURSE_TOTAL_CHAPTERS} chapitres
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> {COURSE_TOTAL_DOCUMENTS} documents
              </span>
              <span className="hero-meta-pill">
                <Icon name="users" /> {COURSE_PUBLISHED_SOURCES.length} sources
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> Sup → Spé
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

      <section className="course-sources-section courses-index">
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
              Trois bibliothèques, un même niveau d’exigence. Clique sur une source pour la filtrer,
              ou combine les filtres dans le panneau.
            </p>
          </div>
          <div className="course-source-grid">
            {COURSE_SOURCES.map((source) => (
              <CourseSourceCard key={source.id} source={source} filters={filters} />
            ))}
          </div>

          <Link className="course-maths-feature" href="/cours/maths-mpsi-mp2i">
            <span className="course-maths-feature-tag">Nouveau · Cours Medil</span>
            <div className="course-maths-feature-copy">
              <h2>Maths MPSI / MP2I : le cours complet, vingt chapitres.</h2>
              <p>
                Définitions, théorèmes, démonstrations, figures et méthodes. Le programme commun de
                première année, dans l’ordre, sans résumé qui passe à côté de l’essentiel.
              </p>
            </div>
            <span className="course-maths-feature-cta">
              Ouvrir le cours <Icon name="arrowRight" />
            </span>
            <span className="course-maths-feature-formula" aria-hidden="true">
              ∑
            </span>
          </Link>

          <Link className="course-maths-feature" href="/cours/maths-pcsi">
            <span className="course-maths-feature-tag">Nouveau · Cours Medil</span>
            <div className="course-maths-feature-copy">
              <h2>Maths PCSI : le programme complet, dix-sept chapitres.</h2>
              <p>
                Analyse, algèbre, probabilités et séries. Le programme PCSI dans l’ordre, avec les
                définitions, les théorèmes, les démonstrations et les méthodes de calcul.
              </p>
            </div>
            <span className="course-maths-feature-cta">
              Ouvrir le cours <Icon name="arrowRight" />
            </span>
            <span className="course-maths-feature-formula" aria-hidden="true">
              ∫
            </span>
          </Link>

          <Link className="course-maths-feature" href="/cours/physique-chimie-pcsi">
            <span className="course-maths-feature-tag">Nouveau · Cours Medil</span>
            <div className="course-maths-feature-copy">
              <h2>Physique-chimie PCSI : le programme complet, quarante chapitres.</h2>
              <p>
                Ondes, mécanique, énergie, statique des fluides et chimie des solutions. Le
                programme PCSI dans l’ordre, avec les options PC et PSI clairement repérées.
              </p>
            </div>
            <span className="course-maths-feature-cta">
              Ouvrir le cours <Icon name="arrowRight" />
            </span>
            <span className="course-maths-feature-formula" aria-hidden="true">
              φ
            </span>
          </Link>

          <Link className="course-maths-feature" href="/cours/physique-chimie-mp2i">
            <span className="course-maths-feature-tag">Nouveau · Cours Medil</span>
            <div className="course-maths-feature-copy">
              <h2>Physique-chimie MP2I : le programme complet, trente et un chapitres.</h2>
              <p>
                Ondes, mécanique, énergie et chimie de l’option sciences de l’ingénieur. Le
                programme MP2I dans l’ordre, avec la physique commune et la chimie SI repérées.
              </p>
            </div>
            <span className="course-maths-feature-cta">
              Ouvrir le cours <Icon name="arrowRight" />
            </span>
            <span className="course-maths-feature-formula" aria-hidden="true">
              ψ
            </span>
          </Link>

          <Link className="course-maths-feature" href="/cours/informatique-mpsi-pcsi">
            <span className="course-maths-feature-tag">Nouveau · Cours Medil</span>
            <div className="course-maths-feature-copy">
              <h2>Informatique MPSI / PCSI : le tronc commun, quinze chapitres.</h2>
              <p>
                Algorithmique, programmation, graphes, bases de données et jeux. Le programme
                d’informatique pour tous, dans l’ordre, avec des exemples et des méthodes.
              </p>
            </div>
            <span className="course-maths-feature-cta">
              Ouvrir le cours <Icon name="arrowRight" />
            </span>
            <span className="course-maths-feature-formula" aria-hidden="true">
              λ
            </span>
          </Link>
        </div>
      </section>

      <section className="section course-library-section courses-index">
        <div className="container">
          <CourseFiltersBar filters={filters} chapterCount={chapterCount} />

          {catalogs.length > 0 ? (
            <div className="course-catalog-list">
              {catalogs.map(({ source, collections }) => (
                <CourseCatalog key={source.id} source={source} collections={collections} compact />
              ))}
            </div>
          ) : (
            <div className="empty-state course-empty">
              <span className="empty-icon">
                <Icon name="book" />
              </span>
              <h3>{EMPTY_COURSE_STATE.title}</h3>
              <p>{EMPTY_COURSE_STATE.text}</p>
              <Link className="btn btn--dark" href={EMPTY_COURSE_STATE.action.href}>
                {EMPTY_COURSE_STATE.action.label}
              </Link>
            </div>
          )}

          <div className="course-next-note">
            <span className="course-next-icon">
              <Icon name="layers" />
            </span>
            <div>
              <strong>Les cours de spé arrivent.</strong>
              <span>
                Les programmes officiels de MP, MPI, PC et PSI sont déjà en ligne ; les polycopiés
                suivront.
              </span>
            </div>
            <span className="course-next-pill">Programmes</span>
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
