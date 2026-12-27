import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { CourseCatalog } from "@/components/content/course-catalog";
import { JsonLd } from "@/components/seo/json-ld";
import {
  countFilteredChapters,
  getCourseCatalogs,
  type CourseFilters,
} from "@/lib/content/course-library";
import {
  getCourseFiliere,
  type CourseFiliere,
} from "@/lib/content/course-filieres";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/seo";

export function CourseFilierePage({ slug }: { slug: string }) {
  const filiere = getCourseFiliere(slug);
  if (!filiere) notFound();

  const filters: CourseFilters = {
    sources: [],
    subjects: [],
    levels: [filiere.level],
    q: "",
  };
  const catalogs = getCourseCatalogs(filters);
  const chapters = countFilteredChapters(filters);
  const documents = catalogs.reduce(
    (total, entry) =>
      total +
      entry.collections.reduce(
        (collectionTotal, collection) =>
          collectionTotal +
          collection.chapters.reduce(
            (chapterTotal, chapter) => chapterTotal + chapter.documents.length,
            0,
          ),
        0,
      ),
    0,
  );
  const related = filiere.related
    .map((relatedSlug) => getCourseFiliere(relatedSlug))
    .filter((item): item is CourseFiliere => item !== null);
  const path = `/cours/${filiere.slug}`;
  const paperHref = filiere.paperTrack
    ? `/concours?track=${encodeURIComponent(filiere.paperTrack)}`
    : "/concours";

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: `Cours ${filiere.level}`, path },
          ]),
          collectionPageJsonLd({
            name: filiere.metaTitle,
            description: filiere.metaDescription,
            path,
          }),
        ]}
      />

      <section className="page-hero page-hero--courses">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <Link className="back-link" href="/cours">
              <Icon name="arrowLeft" /> Toute la bibliothèque
            </Link>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Cours · {filiere.level}
            </p>
            <h1>
              Cours {filiere.level}
              <br />
              <span className="serif-italic">{filiere.tagline}.</span>
            </h1>
            <p className="page-hero-description">{filiere.heroDescription}</p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="book" /> {chapters} chapitre{chapters === 1 ? "" : "s"}
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> {documents} PDF
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> {catalogs.length} source{catalogs.length === 1 ? "" : "s"}
              </span>
              <span className="hero-meta-pill">
                <Icon name="checkCircle" /> Programme officiel
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section course-filiere-section">
        <div className="container">
          <div className="course-filiere-intro">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              La filière
            </p>
            <h2>Comprendre {filiere.level} avant de réviser.</h2>
            {filiere.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="course-filiere-grid">
            {filiere.focus.map((item, index) => (
              <article className="course-filiere-card" key={item.title}>
                <span className="course-filiere-card-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section course-library-section">
        <div className="container">
          <div className="course-sources-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Les documents
              </p>
              <h2>Cours et programmes {filiere.level}.</h2>
            </div>
            <p>
              Les polycopiés sont hébergés par leurs auteurs ; les programmes officiels sont
              relayés depuis prepas.org. Clique sur un document pour l’ouvrir en PDF.
            </p>
          </div>

          {catalogs.length > 0 ? (
            <div className="course-catalog-list">
              {catalogs.map(({ source, collections }) => (
                <CourseCatalog key={source.id} source={source} collections={collections} />
              ))}
            </div>
          ) : (
            <div className="empty-state course-empty">
              <span className="empty-icon">
                <Icon name="book" />
              </span>
              <h3>Les documents de {filiere.level} arrivent.</h3>
              <p>Le programme officiel est en cours d’ajout. Reviens bientôt.</p>
              <Link className="btn btn--dark" href="/cours">
                Toute la bibliothèque
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="section course-filiere-next">
        <div className="container">
          <div className="course-filiere-next-head">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Continuer
            </p>
            <h2>Les filières voisines.</h2>
            <p>
              Une prépa ne se choisit pas seulement par goût : regarde les débouchés, les
              programmes et les annales avant de te décider.
            </p>
          </div>

          <div className="course-filiere-related">
            {related.map((item) => (
              <Link className="course-filiere-related-card" href={`/cours/${item.slug}`} key={item.slug}>
                <span>{item.level}</span>
                <strong>{item.tagline}</strong>
                <Icon name="arrowUpRight" />
              </Link>
            ))}
          </div>

          <div className="course-filiere-cta">
            <Link className="btn btn--dark" href={paperHref}>
              <Icon name="file" /> {filiere.paperTrack ? `Annales ${filiere.paperTrack}` : "Toutes les annales"}
            </Link>
            <Link className="btn btn--outline" href={`/exercices?level=${filiere.level}`}>
              <Icon name="target" /> Exercices {filiere.level}
            </Link>
            <Link className="btn btn--ghost" href="/cours">
              Toute la bibliothèque <Icon name="arrowUpRight" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
