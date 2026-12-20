import { Icon } from "@/components/icons";
import {
  BOOK_FORMAT_LABELS,
  CPGEISTES_LIBRARY_URL,
  formatBookPages,
  formatBookSize,
  getBookDownloadHref,
  getBookOpenHref,
} from "@/lib/content/book-display";
import { formatBookLevels, getBookKind } from "@/lib/content/book-filter-state";
import type { Book } from "@/lib/content/book-library";

const SUMATRA_PDF_URL = "https://www.sumatrapdfreader.org/";

/**
 * Carte d’un livre de la bibliothèque.
 *
 * La couverture affichée est la vraie page de couverture du livre (fichier
 * local ou image de la librairie CPGEistes). Le titre et l’auteur sont repris
 * dans le corps de la carte pour les lecteurs d’écran. « Ouvrir » sert le
 * fichier local ou ouvre le lien Google Drive ; « Télécharger » force
 * l’enregistrement du fichier.
 */
export function BookCard({ book }: { book: Book }) {
  const kind = getBookKind(book.kind);
  const isLocal = book.provider === "local";
  const pages = isLocal ? formatBookPages(book.pages) : null;
  const openHref = getBookOpenHref(book);
  const downloadHref = getBookDownloadHref(book);
  const isDjvu = isLocal && book.format === "djvu";
  const externalLinkProps = isLocal
    ? {}
    : { target: "_blank", rel: "noopener noreferrer" };

  return (
    <article
      id={`book-${book.slug}`}
      className={`book-card book-card--${book.provider}`}
      data-book-slug={book.slug}
    >
      <div className="book-cover">
        {/* eslint-disable-next-line @next/next/no-img-element -- couvertures WebP statiques de public/ */}
        <img src={book.coverSrc} alt="" loading="lazy" decoding="async" />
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
          {book.author ?? "Auteur non précisé"}
          {book.subtitle ? ` · ${book.subtitle}` : ""}
        </p>

        {book.description ? <p className="book-description">{book.description}</p> : null}

        {book.topics && book.topics.length > 0 ? (
          <ul className="book-topics" aria-label="Thèmes">
            {book.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        ) : null}

        <div className="book-facts">
          {isLocal ? (
            <>
              <span>
                <Icon name="file" /> {BOOK_FORMAT_LABELS[book.format]} ·{" "}
                {formatBookSize(book.sizeBytes)}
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
            </>
          ) : (
            <>
              <span>
                <Icon name="link" /> Google Drive
              </span>
              <span>
                <Icon name="book" /> CPGEistes
              </span>
            </>
          )}
        </div>

        <div className="book-actions">
          <a
            className="btn btn--dark btn--sm"
            href={openHref}
            {...externalLinkProps}
          >
            {isLocal ? "Ouvrir" : "Ouvrir sur Drive"} <Icon name="arrowUpRight" />
          </a>
          <a className="book-download" href={downloadHref} {...externalLinkProps}>
            <Icon name="download" /> Télécharger
          </a>
        </div>

        {isDjvu && isLocal ? (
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

        {!isLocal ? (
          <p className="book-source-note">
            <Icon name="link" />
            <span>
              Référencé sur{" "}
              <a href={CPGEISTES_LIBRARY_URL} target="_blank" rel="noopener noreferrer">
                CPGEistes
              </a>{" "}
              · hébergé sur Google Drive.
            </span>
          </p>
        ) : null}
      </div>
    </article>
  );
}
