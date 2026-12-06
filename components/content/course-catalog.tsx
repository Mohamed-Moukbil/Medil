import { Icon } from "@/components/icons";
import {
  countSourceContent,
  type CourseChapter,
  type CourseDocument,
  type CourseSource,
} from "@/lib/content/course-library";

function documentClass(document: CourseDocument) {
  return `course-doc course-doc--${document.kind}`;
}

function ChapterRow({ chapter }: { chapter: CourseChapter }) {
  const course = chapter.documents.find((document) => document.kind === "course");
  const pageLabel = course?.pages ? `${course.pages} pages` : `${chapter.documents.length} documents`;

  return (
    <li className="course-chapter">
      <span className="course-chapter-index" aria-hidden="true">
        {chapter.number ?? "T"}
      </span>

      <div className="course-chapter-main">
        <h4>
          {course ? (
            <a href={course.url} target="_blank" rel="noopener noreferrer">
              {chapter.title}
            </a>
          ) : (
            chapter.title
          )}
        </h4>
        <p className="course-chapter-meta">
          <span>{chapter.eyebrow}</span>
          <span className="dot-sep" />
          <span>{pageLabel}</span>
          {chapter.documents.length > 1 ? (
            <>
              <span className="dot-sep" />
              <span>{chapter.documents.length} documents</span>
            </>
          ) : null}
        </p>
      </div>

      <div className="course-chapter-actions">
        {chapter.documents.map((document) => (
          <a
            key={document.kind}
            className={documentClass(document)}
            href={document.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="course-doc-square" aria-hidden="true" />
            {document.label}
            <Icon name="arrowUpRight" />
          </a>
        ))}
      </div>
    </li>
  );
}

export function CourseCatalog({ source }: { source: CourseSource }) {
  const { chapters, documents } = countSourceContent(source);
  const sourceUrl = source.sourceUrl;

  return (
    <article className={`course-catalog course-catalog--${source.tone}`} aria-labelledby={`course-source-${source.id}`}>
      <header className="course-catalog-head">
        <span className={`course-source-mark course-source-mark--${source.tone}`} aria-hidden="true">
          {source.mark}
        </span>

        <div className="course-catalog-copy">
          <p className="course-catalog-kicker">
            {source.school} <span aria-hidden="true">·</span> {source.levels.join(" · ")}{" "}
            <span aria-hidden="true">·</span> {source.subjects.join(" · ")}
          </p>
          <h2 id={`course-source-${source.id}`}>{source.name}</h2>
          <p>{source.description}</p>
        </div>

        <div className="course-catalog-side">
          <span>
            <strong>{chapters}</strong> chapitres
          </span>
          <span>
            <strong>{documents}</strong> documents
          </span>
          {sourceUrl ? (
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
              Voir la source <Icon name="arrowUpRight" />
            </a>
          ) : null}
        </div>
      </header>

      <div className="course-catalog-body">
        {source.collections.map((collection) => (
          <section className="course-collection" key={collection.id}>
            <div className="course-collection-head">
              <h3>{collection.title}</h3>
              <span>{collection.chapters.length} chapitres</span>
            </div>
            <ol className="course-chapter-list">
              {collection.chapters.map((chapter) => (
                <ChapterRow key={chapter.id} chapter={chapter} />
              ))}
            </ol>
          </section>
        ))}
      </div>

      <footer className="course-catalog-foot">
        <span>
          PDF hébergés par {source.sourceLabel}. Les droits restent ceux de l’auteur.
        </span>
        {sourceUrl ? (
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
            Ouvrir le site <Icon name="arrowUpRight" />
          </a>
        ) : null}
      </footer>
    </article>
  );
}
