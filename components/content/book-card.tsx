import { Icon } from "@/components/icons";
import { formatBookLevels, getBookKind } from "@/lib/content/book-filter-state";
import {
  BOOK_FORMAT_LABELS,
  formatBookPages,
  formatBookSize,
  type Book,
} from "@/lib/content/book-library";

const SUMATRA_PDF_URL = "https://www.sumatrapdfreader.org/";

/**
 * Carte d’un livre de la bibliothèque.
 *
 * La couverture est décorative (le titre et l’auteur sont repris dans le corps
 * de la carte pour les lecteurs d’écran). Le bouton « Ouvrir » sert le fichier
 * en ligne ; « Télécharger » ajoute `?download=1` pour forcer l’enregistrement.
 */
export function BookCard({ book }: { book: Book }) {
  const kind = getBookKind(book.kind);
  const pages = formatBookPages(book.pages);
  const openHref = `/api/books/${encodeURIComponent(book.slug)}`;
  const downloadHref = `/api/books/${encodeURIComponent(book.slug)}?download=1`;
  const isDjvu = book.format === "djvu";

  return (
    <article className="book-card reveal" data-book-slug={book.slug}>
      <div
        className={`book-cover book-cover--${book.tone}`}
        data-motif={book.coverMark}
        aria-hidden="true"
      >
        <div className="book-cover-top">
          <span className="book-cover-subject">{book.subject}</span>
          <span className="book-cover-format">{BOOK_FORMAT_LABELS[book.format]}</span>
        </div>
        <div className="book-cover-title">
          <span className="book-cover-kind">{kind?.shortLabel ?? book.kind}</span>
          <strong>{book.title}</strong>
          {book.subtitle ? <span>{book.subtitle}</span> : null}
        </div>
        <div className="book-cover-foot">
          <span>{book.author}</span>
          <span>{pages ?? BOOK_FORMAT_LABELS[book.format]}</span>
        </div>
      </div>

      <div className="book-card-body">
        <div className="book-card-kicker">
          <span className={`book-kind-pill book-kind-pill--${book.tone}`}>
            {kind?.label ?? book.kind}
          </span>
          <span>{book.subject}</span>
          <span className="dot-sep" />
          <span>{formatBookLevels(book.levels)}</span>
        </div>

        <h3 className="book-title">{book.title}</h3>
        <p className="book-byline">
          {book.author}
          {book.subtitle ? ` · ${book.subtitle}` : ""}
        </p>

        <p className="book-description">{book.description}</p>

        <ul className="book-topics" aria-label="Thèmes">
          {book.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>

        <div className="book-facts">
          <span>
            <Icon name="file" /> {BOOK_FORMAT_LABELS[book.format]} · {formatBookSize(book.sizeBytes)}
          </span>
          {pages ? (
            <span>
              <Icon name="book" /> {pages}
            </span>
          ) : null}
          {book.publisher ? (
            <span className="book-fact-publisher">{book.publisher}</span>
          ) : null}
          {book.year ? (
            <span>
              <Icon name="calendar" /> {book.year}
            </span>
          ) : null}
        </div>

        <div className="book-actions">
          <a
            className="btn btn--dark btn--sm"
            href={openHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ouvrir <Icon name="arrowUpRight" />
          </a>
          <a className="book-download" href={downloadHref}>
            <Icon name="download" /> Télécharger
          </a>
        </div>

        {isDjvu ? (
          <p className="book-format-note">
            <Icon name="lightbulb" />
            <span>
              Format DjVu : à ouvrir avec un lecteur compatible comme{" "}
              <a href={SUMATRA_PDF_URL} target="_blank" rel="noopener noreferrer">
                SumatraPDF
              </a>
              .
            </span>
          </p>
        ) : null}
      </div>
    </article>
  );
}
