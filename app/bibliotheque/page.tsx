import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { BookCard } from "@/components/content/book-card";
import { BookFiltersBar } from "@/components/content/book-filters";
import {
  BOOK_COUNT,
  BOOKS,
  formatBookSize,
  getBookFilterItems,
  getBookTotals,
  getFilteredBooks,
  groupBooksBySubject,
} from "@/lib/content/book-library";
import {
  countActiveBookFilters,
  parseBookFilters,
  type BookSubject,
} from "@/lib/content/book-filter-state";
import { buildMetadata } from "@/lib/seo";

const SUBJECT_BLURBS: Record<BookSubject, string> = {
  Maths:
    "Cours, méthodes, recueils d’exercices et annales pour travailler les mathématiques du sup aux concours.",
  Physique:
    "Tout-en-un, méthodes et exercices, QCM et oraux de physique pour les filières scientifiques.",
  Chimie:
    "Cours et tout-en-un, exercices et TP de chimie pour préparer les épreuves écrites et orales.",
  Informatique:
    "Programmation et méthodes pour l’informatique des classes préparatoires.",
  "Sciences de l'ingénieur":
    "Résumés de cours et méthodes de SII pour les filières scientifiques.",
  Anglais:
    "Annales et corrigés pour préparer les épreuves d’anglais des grandes écoles.",
  "Sciences humaines et culture":
    "Droit, géopolitique et histoire des sciences pour élargir sa culture générale.",
  "Méthodes et orientation":
    "Guides pratiques, témoignages et conseils pour entrer en prépa et réussir ses années.",
};

function bookGroupId(subject: BookSubject) {
  return `book-group-${subject
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const filters = parseBookFilters(params);
  const noindex = countActiveBookFilters(filters) > 0;

  return buildMetadata({
    title: "Bibliothèque de livres : cours, exercices et oraux de prépa",
    description:
      "Les livres et polycopiés de la bibliothèque Medil : maths, physique, chimie, informatique, anglais et culture générale pour les filières CPGE, à lire en ligne ou à télécharger depuis Google Drive.",
    path: "/bibliotheque",
    noindex,
  });
}

export default async function BibliothequePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters = parseBookFilters(params);
  const allItems = getBookFilterItems();
  const filteredBooks = getFilteredBooks(filters);
  const groups = groupBooksBySubject(filteredBooks);
  const totals = getBookTotals(BOOKS);
  const filteredTotals = getBookTotals(filteredBooks);
  const hasFilters = countActiveBookFilters(filters) > 0;

  return (
    <>
      <section className="page-hero page-hero--books">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Bibliothèque · Livres & polycopiés
            </p>
            <h1>
              Des livres entiers,
              <br />
              <span className="serif-italic">à portée de clic.</span>
            </h1>
            <p className="page-hero-description">
              Cours, recueils d’exercices et oraux sélectionnés pour les prépas et les
              concours : les livres de la bibliothèque Medil et les ouvrages référencés par
              CPGEistes, à lire en ligne ou à ouvrir depuis Google Drive. Filtre par matière,
              filière et type d’ouvrage pour trouver le bon volume.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="book" /> {totals.books} livres
              </span>
              <span className="hero-meta-pill">
                <Icon name="link" /> {totals.local} fichiers locaux · {totals.external}{" "}
                liens Drive
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> {totals.pages.toLocaleString("fr-FR")} pages (fichiers
                locaux)
              </span>
              <span className="hero-meta-pill">
                <Icon name="download" /> {formatBookSize(totals.sizeBytes)} (fichiers
                locaux)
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

      <section className="section books-library" id="livres">
        <div className="container">
          <div className="books-note reveal">
            <span className="books-note-icon" aria-hidden="true">
              <Icon name="book" />
            </span>
            <div className="books-note-copy">
              <strong>Des ouvrages entiers, prêts à lire.</strong>
              <span>
                La bibliothèque réunit {totals.local} fichiers hébergés par Medil et{" "}
                {totals.external} ouvrages référencés par CPGEistes. Les fichiers locaux
                s’affichent dans le navigateur ou se téléchargent ; les livres CPGEistes
                s’ouvrent et se téléchargent depuis leur lien Google Drive. Les DjVu
                s’ouvrent avec un lecteur compatible.
              </span>
            </div>
            <a
              className="books-note-link"
              href="https://www.sumatrapdfreader.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lecteur DjVu : SumatraPDF <Icon name="arrowUpRight" />
            </a>
          </div>

          <BookFiltersBar filters={filters} items={allItems} bookCount={filteredBooks.length} />

          {groups.length === 0 ? (
            <div className="empty-state books-empty">
              <span className="empty-icon">
                <Icon name="book" />
              </span>
              <h3>Aucun livre ne correspond.</h3>
              <p>
                Essaie un autre type d’ouvrage, une autre matière ou une autre filière — ou
                efface les filtres pour revoir toute la bibliothèque.
              </p>
              <Link className="btn btn--dark" href="/bibliotheque">
                Réinitialiser les filtres <Icon name="arrowRight" />
              </Link>
            </div>
          ) : (
            <div className="book-groups">
              {groups.map(({ subject, books }) => {
                const groupId = bookGroupId(subject);
                return (
                  <section key={subject} className="book-group" aria-labelledby={groupId}>
                    <div className="book-group-head">
                      <div className="book-group-title">
                        <p className="eyebrow">
                          <span className="eyebrow-dot" />
                          {books.length} livre{books.length === 1 ? "" : "s"}
                        </p>
                        <h2 id={groupId}>{subject}</h2>
                      </div>
                      <p className="book-group-blurb">{SUBJECT_BLURBS[subject]}</p>
                    </div>
                    <div className="book-grid">
                      {books.map((book) => (
                        <BookCard key={book.slug} book={book} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          <div className="resources-footer books-footer reveal">
            <div className="resources-footer-icon" aria-hidden="true">
              <Icon name="sparkles" />
            </div>
            <div className="resources-footer-copy">
              <h3>Un livre manque à l’étagère ?</h3>
              <p>
                Partage tes références et tes coups de cœur sur le forum pour faire grandir
                la bibliothèque de toute la communauté.
              </p>
            </div>
            <div className="resources-footer-actions">
              <Link className="btn btn--dark" href="/forum">
                Proposer un livre <Icon name="arrowUpRight" />
              </Link>
              <Link className="btn btn--outline" href="/ressources">
                Explorer les ressources <Icon name="link" />
              </Link>
            </div>
          </div>

          <p className="resources-disclaimer">
            <Icon name="book" />
            {hasFilters ? (
              <>
                {filteredTotals.books} livre{filteredTotals.books === 1 ? "" : "s"} affiché
                {filteredTotals.books === 1 ? "" : "s"} sur {BOOK_COUNT}. Les fichiers locaux
                sont servis à la demande par la bibliothèque.
              </>
            ) : (
              <>
                {BOOK_COUNT} ouvrages : {totals.local} fichiers locaux servis à la demande (
                {totals.pdf} PDF · {totals.djvu} DjVu) et {totals.external} liens Google
                Drive référencés par CPGEistes.
              </>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
