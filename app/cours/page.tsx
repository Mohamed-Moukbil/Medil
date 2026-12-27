import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { CourseCatalog } from "@/components/content/course-catalog";
import { CourseFiltersBar } from "@/components/content/course-filters";
import {
  COURSE_PUBLISHED_SOURCES,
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
      "Le cours Medil de maths MPSI / MP2I, PCSI, MP, PSI, MPI et PC, de physique-chimie MPSI, PCSI et MP2I, de physique MP, PSI, MPI et PC, d’informatique MPSI / PCSI, MP2I, MP, PSI, MPI et PC, et les programmes officiels de toutes les filières scientifiques.",
    path: "/cours",
    noindex,
  });
}

const EMPTY_COURSE_STATE = {
  title: "Aucun cours ne correspond.",
  text: "Change de matière ou de niveau pour retrouver les cours et les programmes officiels.",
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
              Les cours Medil de maths MPSI / MP2I, PCSI, MP, PSI, MPI et PC, de physique-chimie
              MPSI, PCSI et MP2I, de physique MP, PSI, MPI et PC, d’informatique MPSI / PCSI, MP2I,
              MP, PSI, MPI et PC, et les programmes officiels de toutes les filières scientifiques,
              du sup à la spé. Des documents complets, sans résumé qui passe à côté de l’essentiel.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="book" /> {COURSE_TOTAL_CHAPTERS} chapitres
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> {COURSE_TOTAL_DOCUMENTS} documents
              </span>
              <span className="hero-meta-pill">
                <Icon name="users" /> {COURSE_PUBLISHED_SOURCES.length} source
                {COURSE_PUBLISHED_SOURCES.length === 1 ? "" : "s"}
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
