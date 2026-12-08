import Link from "next/link";
import { Icon } from "@/components/icons";
import { CourseCatalog } from "@/components/content/course-catalog";
import { getCourseSource, type CourseSourceId } from "@/lib/content/course-library";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/seo";

type SourceCoursePageProps = {
  sourceId: CourseSourceId;
};

/**
 * Page de cours unique pour une source de la bibliothèque (Medil, Louis-le-Grand, Henri-IV).
 *
 * Chaque source expose ses propres chapitres via `collections` : le composant rend le
 * catalogue dédié à cette source avec le même bandeau de hero que les filières.
 */
export function SourceCoursePage({ sourceId }: SourceCoursePageProps) {
  const source = getCourseSource(sourceId);
  if (!source) return null;

  const collections = source.collections;
  const chapters = collections.reduce((total, collection) => total + collection.chapters.length, 0);
  const documents = collections.reduce(
    (total, collection) =>
      total + collection.chapters.reduce((sum, chapter) => sum + chapter.documents.length, 0),
    0,
  );
  const path = `/cours/${source.id}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: source.name, path },
          ]),
          collectionPageJsonLd({
            name: source.name,
            description: source.description,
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
              Cours · Maths
            </p>
            <h1>
              {source.levelLabel === "Sup → Spé" ? (
                <>
                  Mathématiques
                  <br />
                  <span className="serif-italic">MPSI · MP2I.</span>
                </>
              ) : (
                <>
                  Cours de maths
                  <br />
                  <span className="serif-italic">{source.name}.</span>
                </>
              )}
            </h1>
            <p className="page-hero-description">{source.description}</p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="book" /> {chapters} chapitre{chapters === 1 ? "" : "s"}
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" />{" "}
                {source.id === "medil" ? "Programmes officiels" : `${documents} PDF`}
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> {collections.length} partie{collections.length === 1 ? "" : "s"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section course-library-section">
        <div className="container">
          {source.status === "published" ? (
            <CourseCatalog source={source} collections={collections} />
          ) : (
            <div className="empty-state course-empty">
              <span className="empty-icon">
                <Icon name="book" />
              </span>
              <h3>Cours en préparation.</h3>
              <p>Ce cours arrive bientôt sur MEDIL.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
