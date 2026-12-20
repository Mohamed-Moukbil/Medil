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
    "Cours de référence, recueils d’exercices corrigés et oraux X/ENS pour travailler les maths du sup à la spé.",
  Physique:
    "Polycopiés, tout-en-un et méthodes et exercices pour la première année MPSI et MP2I.",
  Informatique:
    "Les livres d’informatique rejoindront la bibliothèque dès qu’ils seront ajoutés.",
};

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
      "Les livres et polycopiés de la bibliothèque Medil : cours et exercices corrigés de maths et de physique pour MPSI, MP2I, MP, MPI, PC et PSI, à lire en ligne ou à télécharger en PDF et DjVu.",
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
  const informatiqueOnly =
    filters.subjects.length > 0 &&
    filters.subjects.every((subject) => subject === "Informatique");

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
              Cours, recueils d’exercices et oraux sélectionnés pour les prépas
              scientifiques : les livres de la bibliothèque Medil, à lire en ligne ou à
              télécharger. Filtre par matière, filière et type d’ouvrage pour trouver le
              bon volume.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="book" /> {totals.books} livres
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> {totals.pdf} PDF · {totals.djvu} DjVu
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> {totals.pages.toLocaleString("fr-FR")} pages
              </span>
              <span className="hero-meta-pill">
                <Icon name="download" /> {formatBookSize(totals.sizeBytes)}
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
                Chaque livre est un vrai fichier de la bibliothèque, servi à la demande et
                téléchargeable. Les PDF s’affichent dans le navigateur ; les DjVu s’ouvrent
                avec un lecteur compatible.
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
              <h3>
                {informatiqueOnly
                  ? "Pas encore de livre d’informatique."
                  : "Aucun livre ne correspond."}
              </h3>
              <p>
                {informatiqueOnly
                  ? "La bibliothèque contient pour l’instant des ouvrages de maths et de physique. Les livres d’informatique seront ajoutés dès qu’ils seront disponibles."
                  : "Essaie un autre type d’ouvrage, une autre matière ou une autre filière — ou efface les filtres pour revoir toute la bibliothèque."}
              </p>
              <Link className="btn btn--dark" href="/bibliotheque">
                Réinitialiser les filtres <Icon name="arrowRight" />
              </Link>
            </div>
          ) : (
            <div className="book-groups">
              {groups.map(({ subject, books }) => (
                <section
                  key={subject}
                  className="book-group"
                  aria-labelledby={`book-group-${subject}`}
                >
                  <div className="book-group-head">
                    <div className="book-group-title">
                      <p className="eyebrow">
                        <span className="eyebrow-dot" />
                        {books.length} livre{books.length === 1 ? "" : "s"}
                      </p>
                      <h2 id={`book-group-${subject}`}>{subject}</h2>
                    </div>
                    <p className="book-group-blurb">{SUBJECT_BLURBS[subject]}</p>
                  </div>
                  <div className="book-grid">
                    {books.map((book) => (
                      <BookCard key={book.slug} book={book} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {!filters.subjects.includes("Informatique") &&
          !groups.some((group) => group.subject === "Informatique") ? (
            <div className="books-next-note">
              <span className="books-next-icon" aria-hidden="true">
                <Icon name="code" />
              </span>
              <div>
                <strong>Le rayon informatique arrive.</strong>
                <span>
                  Les livres d’informatique rejoindront la bibliothèque dès qu’ils seront
                  ajoutés. En attendant, les ressources d’informatique sont déjà en ligne.
                </span>
              </div>
              <Link className="btn btn--outline btn--sm" href="/ressources?subject=Informatique">
                Voir les ressources <Icon name="arrowRight" />
              </Link>
            </div>
          ) : null}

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
                {filteredTotals.books === 1 ? "" : "s"} sur {BOOK_COUNT}. Les fichiers sont
                servis à la demande par la bibliothèque.
              </>
            ) : (
              <>
                {BOOK_COUNT} ouvrages · {totals.pages.toLocaleString("fr-FR")} pages ·{" "}
                {formatBookSize(totals.sizeBytes)}. Les fichiers sont servis à la demande par
                la bibliothèque.
              </>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
