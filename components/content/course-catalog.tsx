import Link from "next/link";
import { Icon } from "@/components/icons";
import {
  getCourseSourceCoursePath,
  type CourseChapter,
  type CourseCollection,
  type CourseDocument,
  type CourseSource,
} from "@/lib/content/course-library";

function documentClass(document: CourseDocument) {
  return `course-doc course-doc--${document.kind}`;
}

function isInternalUrl(url: string) {
  return url.startsWith("/");
}

function documentIcon(document: CourseDocument) {
  if (document.kind === "programme") return "file" as const;
  if (document.kind === "exercices") return "target" as const;
  return isInternalUrl(document.url) ? ("book" as const) : ("file" as const);
}

function documentAriaLabel(document: CourseDocument) {
  return document.pages != null ? `${document.label} · ${document.pages} pages` : document.label;
}

function ChapterRow({ chapter }: { chapter: CourseChapter }) {
  const course = chapter.documents.find((document) => document.kind === "course");
  const isProgramme = chapter.documents.some((document) => document.kind === "programme");
  const pagedCourse = chapter.documents.find((document) => document.pages != null);
  const pageLabel =
    pagedCourse?.pages != null
      ? `${pagedCourse.pages} pages`
      : `${chapter.documents.length} document${chapter.documents.length === 1 ? "" : "s"}`;
  const countLabel = isProgramme
    ? `${chapter.documents.length} matière${chapter.documents.length === 1 ? "" : "s"}`
    : pageLabel;

  return (
    <li className="course-chapter">
      <span className="course-chapter-index" aria-hidden="true">
        {chapter.number ?? "T"}
      </span>

      <div className="course-chapter-main">
        <h4>
          {course ? (
            <a
              href={course.url}
              {...(isInternalUrl(course.url)
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
            >
              {chapter.title}
            </a>
          ) : (
            chapter.title
          )}
        </h4>
        <p className="course-chapter-meta">
          <span>{chapter.eyebrow}</span>
          {chapter.subtitle ? (
            <>
              <span className="dot-sep" />
              <span>{chapter.subtitle}</span>
            </>
          ) : null}
          <span className="dot-sep" />
          <span>{countLabel}</span>
        </p>
      </div>

      <div className="course-chapter-actions">
        {chapter.documents.map((document) => {
          const showLabel = document.kind === "programme";
          return (
            <a
              key={`${document.kind}-${document.label}`}
              className={`${documentClass(document)}${showLabel ? " course-doc--labelled" : ""}`}
              href={document.url}
              {...(isInternalUrl(document.url)
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
              aria-label={documentAriaLabel(document)}
              title={documentAriaLabel(document)}
            >
              <Icon name={documentIcon(document)} />
              {showLabel ? <span className="course-doc-label">{document.label}</span> : null}
            </a>
          );
        })}
      </div>
    </li>
  );
}

type CourseCatalogProps = {
  source: CourseSource;
  collections: CourseCollection[];
  /** Sur l’index, chaque collection montre un aperçu et renvoie vers sa page complète. */
  compact?: boolean;
};

/** Nombre de chapitres visibles dans l’aperçu d’une collection sur l’index. */
const COLLECTION_PREVIEW_LIMIT = 4;

export function CourseCatalog({ source, collections, compact = false }: CourseCatalogProps) {
  const chapters = collections.reduce(
    (total, collection) => total + collection.chapters.length,
    0,
  );
  const documents = collections.reduce(
    (total, collection) =>
      total + collection.chapters.reduce((sum, chapter) => sum + chapter.documents.length, 0),
    0,
  );
  const sourceUrl = source.sourceUrl;

  return (
    <article
      className={`course-catalog course-catalog--${source.tone}`}
      aria-labelledby={`course-source-${source.id}`}
    >
      <header className="course-catalog-head">
        <span
          className={`course-source-mark course-source-mark--${source.tone}${
            source.logo ? " course-source-mark--logo" : ""
          }`}
          aria-hidden="true"
        >
          {source.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={source.logo} alt="" decoding="async" />
          ) : (
            source.mark
          )}
        </span>

        <div className="course-catalog-copy">
          <p className="course-catalog-kicker">
            {source.school} <span aria-hidden="true">·</span> {source.levelLabel}{" "}
            <span aria-hidden="true">·</span> {source.subjects.join(" · ")}
          </p>
          <h2 id={`course-source-${source.id}`}>{source.name}</h2>
          <p>{source.description}</p>
        </div>

        <div className="course-catalog-side">
          <span>
            <strong>{chapters}</strong> chapitre{chapters === 1 ? "" : "s"}
          </span>
          <span>
            <strong>{documents}</strong> document{documents === 1 ? "" : "s"}
          </span>
          {sourceUrl ? (
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
              Voir la source <Icon name="arrowUpRight" />
            </a>
          ) : null}
        </div>
      </header>

      {source.attribution ? (
        <div className="course-attribution">
          <span className="course-attribution-icon" aria-hidden="true">
            <Icon name="user" />
          </span>
          <p>
            {source.attribution.prefix}{" "}
            <a href={source.attribution.url} target="_blank" rel="noopener noreferrer">
              {source.attribution.name}
            </a>{" "}
            {source.attribution.suffix}
          </p>
          <a
            className="course-attribution-site"
            href={source.attribution.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {source.attribution.siteLabel} <Icon name="arrowUpRight" />
          </a>
        </div>
      ) : null}

      <div className="course-catalog-body">
        {collections.map((collection) => {
          const preview = Boolean(
            compact &&
              collection.href &&
              collection.chapters.length > COLLECTION_PREVIEW_LIMIT,
          );
          const visibleChapters = preview
            ? collection.chapters.slice(0, COLLECTION_PREVIEW_LIMIT)
            : collection.chapters;

          return (
            <section className="course-collection" key={collection.id}>
              <div className="course-collection-head">
                <h3>{collection.title}</h3>
                <span>
                  {collection.chapters.length} chapitre
                  {collection.chapters.length === 1 ? "" : "s"}
                </span>
              </div>
              <ol className="course-chapter-list">
                {visibleChapters.map((chapter) => (
                  <ChapterRow key={chapter.id} chapter={chapter} />
                ))}
              </ol>
              {preview && collection.href ? (
                <Link className="course-collection-more" href={collection.href}>
                  Voir les {collection.chapters.length} chapitres <Icon name="arrowRight" />
                </Link>
              ) : null}
            </section>
          );
        })}
      </div>

      <footer className="course-catalog-foot">
        <span>
          {source.id === "medil"
            ? "Cours Medil et programmes officiels relayés par prepas.org. Les droits des PDF restent ceux de leurs auteurs."
            : `PDF hébergés par ${source.sourceLabel}. Les droits restent ceux de l’auteur.`}
        </span>
        <Link href={getCourseSourceCoursePath(source.id)}>
          Voir le cours <Icon name="arrowRight" />
        </Link>
        {sourceUrl ? (
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
            Ouvrir le site <Icon name="arrowUpRight" />
          </a>
        ) : null}
      </footer>
    </article>
  );
}
