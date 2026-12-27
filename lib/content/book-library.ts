import {
  BOOK_SUBJECTS,
  type BookFilterItem,
  type BookFilters,
  type BookKind,
  type BookLevel,
  type BookSubject,
  matchesBookFilterItem,
} from "./book-filter-state";
import { CPGEISTES_BOOKS } from "./books-cpgeistes";

/**
 * Catalogue des livres de la bibliothèque MEDIL.
 *
 * Deux origines cohabitent :
 *   - les livres locaux, dont le vrai fichier est dans `books/` et servi par
 *     `/api/books/<slug>` (disque en développement, bucket R2 en production) ;
 *   - les livres référencés par CPGEistes, ouverts et téléchargés depuis leur
 *     lien Google Drive, avec leur couverture réelle stockée dans `public/`.
 *
 * Aucun livre factice n’est référencé ici. Les métadonnées inconnues des livres
 * externes (taille, pages, format, description) restent absentes.
 */

export type BookFormat = "pdf" | "djvu";

export type BookTone = "lime" | "sky" | "peach" | "butter" | "lilac" | "mint";

export type BookProvider = "local" | "cpgeistes";

type BookBase = {
  slug: string;
  title: string;
  subtitle?: string;
  author?: string;
  subject: BookSubject;
  levels: readonly BookLevel[];
  kind: BookKind;
  provider: BookProvider;
  /** Couverture réelle du livre, stockée localement dans `public/`. */
  coverSrc: string;
  description?: string;
  topics?: readonly string[];
  tone: BookTone;
  featured?: boolean;
};

export type LocalBook = BookBase & {
  provider: "local";
  format: BookFormat;
  /** Nom exact du fichier dans `books/` (et clé R2 `books/<filename>`). */
  filename: string;
  sizeBytes: number;
  pages?: number;
  year?: number;
  publisher?: string;
};

export type ExternalBook = BookBase & {
  provider: "cpgeistes";
  /** Identifiant du fichier Google Drive fourni par la librairie CPGEistes. */
  driveId: string;
};

export type Book = LocalBook | ExternalBook;

const LOCAL_BOOKS: readonly LocalBook[] = [
  {
    slug: "350-exercices-corriges-analyse",
    title: "350 exercices corrigés d’analyse",
    author: "Mohammed Aassila",
    subject: "Maths",
    levels: ["MPSI", "MP2I", "PCSI", "MP", "MPI", "PC", "PSI"],
    kind: "exercices",
    provider: "local",
    coverSrc: "/books/covers/350-exercices-corriges-analyse.webp",
    format: "pdf",
    filename: "350 exercices corrigés d_Analyse 2023 (Mohammed Aasila).pdf",
    sizeBytes: 68304499,
    pages: 368,
    year: 2023,
    description:
      "Un recueil de 350 exercices d’analyse corrigés pour s’entraîner sur tout le programme de mathématiques des filières scientifiques.",
    topics: ["Analyse", "Exercices corrigés", "Entraînement"],
    tone: "lime",
  },
  {
    slug: "400-exercices-corriges-algebre",
    title: "400 exercices corrigés d’algèbre",
    author: "Mohammed Aassila",
    subject: "Maths",
    levels: ["MPSI", "MP2I", "PCSI", "MP", "MPI", "PC", "PSI"],
    kind: "exercices",
    provider: "local",
    coverSrc: "/books/covers/400-exercices-corriges-algebre.webp",
    format: "pdf",
    filename: "400 exercices corrigés d'algèbre 2024 (Mohammed Aassila).pdf",
    sizeBytes: 96462040,
    pages: 443,
    year: 2024,
    description:
      "400 exercices d’algèbre avec corrigés détaillés pour travailler les méthodes, les structures et les réflexes de calcul.",
    topics: ["Algèbre", "Exercices corrigés", "Méthodes"],
    tone: "sky",
  },
  {
    slug: "oraux-ens-algebre-3",
    title: "Oraux de l’ENS — Algèbre 3",
    author: "Serge Francinou, Hervé Gianella, Serge Nicolas",
    subject: "Maths",
    levels: ["MP", "MPI"],
    kind: "oraux",
    provider: "local",
    coverSrc: "/books/covers/oraux-ens-algebre-3.webp",
    format: "djvu",
    filename:
      "Exercices de mathématiques Oraux de l_ENS _ Algebre 3 -- Serge Francinou, Hervé Gianella, Serge Nicolas -- Enseignement des mathématiques, -- isbn13 9782842250928 -- 3fccc6078a00b7c5f0e50543139c9e.djvu",
    sizeBytes: 5120290,
    publisher: "Calvage & Mounet",
    description:
      "Exercices d’oraux de l’ENS autour de l’algèbre, avec corrigés et commentaires, dans la série de référence de Francinou, Gianella et Nicolas.",
    topics: ["Algèbre", "Oraux", "ENS", "DjVu"],
    tone: "peach",
  },
  {
    slug: "gourdon-algebre-probabilites",
    title: "Les maths en tête — Algèbre et probabilités",
    author: "Xavier Gourdon",
    subject: "Maths",
    levels: ["MP", "MPI"],
    kind: "cours",
    provider: "local",
    coverSrc: "/books/covers/gourdon-algebre-probabilites.webp",
    format: "pdf",
    filename: "Les maths en tête. Algèbre et probabilités by Xavier Gourdon (z-lib.org).pdf",
    sizeBytes: 213583427,
    pages: 414,
    publisher: "Ellipses",
    description:
      "Le cours de référence d’algèbre et de probabilités en seconde année : rappels, méthodes et exercices pour approfondir.",
    topics: ["Algèbre", "Probabilités", "Cours"],
    tone: "butter",
    featured: true,
  },
  {
    slug: "gourdon-analyse",
    title: "Les maths en tête — Analyse",
    subtitle: "3e édition",
    author: "Xavier Gourdon",
    subject: "Maths",
    levels: ["MP", "MPI"],
    kind: "cours",
    provider: "local",
    coverSrc: "/books/covers/gourdon-analyse.webp",
    format: "pdf",
    filename: "Les maths en tête. Analyse - 3e édition by Xavier Gourdon (z-lib.org).pdf",
    sizeBytes: 244246615,
    pages: 454,
    publisher: "Ellipses",
    description:
      "Le cours d’analyse de référence en seconde année, avec démonstrations, méthodes et exercices d’approfondissement.",
    topics: ["Analyse", "Cours", "Approfondissement"],
    tone: "lilac",
    featured: true,
  },
  {
    slug: "oraux-x-ens-mathematiques-1",
    title: "Oraux X-ENS — Mathématiques",
    subtitle: "Volume 1",
    author: "Serge Francinou, Hervé Gianella, Serge Nicolas",
    subject: "Maths",
    levels: ["MP", "MPI", "PC", "PSI"],
    kind: "oraux",
    provider: "local",
    coverSrc: "/books/covers/oraux-x-ens-mathematiques-1.webp",
    format: "pdf",
    filename:
      "ilide.info-pdfcoffee-com-oraux-x-ens-1-pr_48dbdaa7ff8b83a16802cff6412c23ef.pdf",
    sizeBytes: 41482066,
    pages: 1690,
    description:
      "Les exercices d’oraux X et ENS en mathématiques, corrigés et commentés, pour préparer les épreuves orales des filières scientifiques.",
    topics: ["Oraux", "X/ENS", "Corrigés"],
    tone: "mint",
  },
  {
    slug: "cours-physique-mp2i",
    title: "Cours de physique MP2I",
    author: "Polycopié local",
    subject: "Physique",
    levels: ["MP2I"],
    kind: "cours",
    provider: "local",
    coverSrc: "/books/covers/cours-physique-mp2i.webp",
    format: "pdf",
    filename: "livre_physique_MP2I (1).pdf",
    sizeBytes: 47467490,
    description:
      "Un cours complet de physique pour la classe de MP2I (première année), compilé en LuaTeX et déposé dans la bibliothèque.",
    topics: ["Physique", "Cours complet", "MP2I"],
    tone: "sky",
  },
  {
    slug: "1001-questions-physique",
    title: "1001 questions de la physique en prépa",
    subtitle: "1re année MPSI-PTSI · 3e édition",
    author: "Garing, Lhopital",
    subject: "Physique",
    levels: ["MPSI"],
    kind: "exercices",
    provider: "local",
    coverSrc: "/books/covers/1001-questions-physique.webp",
    format: "pdf",
    filename:
      "ilide.info-ellipses-les-1001-questions-de-la-physique-en-prepa-1ere-annee-mpsi-ptsi-3ed-pr_b9dcc50fbe71465cf98afba3bd51b6c4.pdf",
    sizeBytes: 52588022,
    pages: 787,
    publisher: "Ellipses",
    description:
      "1001 questions de physique de première année, avec réponses, pour vérifier ses connaissances et préparer les colles.",
    topics: ["Physique", "QCM", "Colles"],
    tone: "peach",
  },
  {
    slug: "physique-methodes-exercices-mpsi-mp2i",
    title: "Physique — Méthodes et exercices",
    subtitle: "MPSI-MP2I · 3e édition",
    author: "Anne-Emmanuelle Badel, Emmanuel Angot",
    subject: "Physique",
    levels: ["MPSI", "MP2I"],
    kind: "exercices",
    provider: "local",
    coverSrc: "/books/covers/physique-methodes-exercices-mpsi-mp2i.webp",
    format: "pdf",
    filename:
      "Physique Méthodes et Exercices MPSI-MP2I - 3e édition -- Anne-Emmanuelle Badel, Emmanuel Angot -- 2021 -- Dunod -- isbn13 9782100834587 -- f79d526a14693fc2d86f58cb8faa9464 -- Anna’s Archive.pdf",
    sizeBytes: 18126491,
    pages: 758,
    year: 2021,
    publisher: "Dunod",
    description:
      "Méthodes, rappels de cours et exercices corrigés de physique pour la première année MPSI et MP2I.",
    topics: ["Méthodes", "Exercices corrigés", "MPSI-MP2I"],
    tone: "lime",
    featured: true,
  },
  {
    slug: "physique-tout-en-un-mpsi-mp2i",
    title: "Physique — Tout-en-un",
    subtitle: "MPSI-MP2I · 3e édition",
    author: "Bernard Salamito, Stéphane Cardini, Damien Jurine",
    subject: "Physique",
    levels: ["MPSI", "MP2I"],
    kind: "cours",
    provider: "local",
    coverSrc: "/books/covers/physique-tout-en-un-mpsi-mp2i.webp",
    format: "pdf",
    filename:
      "Physique tout-en-un MPSI-MP2I - 3e édition -- Bernard Salamito, Stéphane Cardini, Damien Jurine, -- 2025 -- ea9d8e7169aaa564b5e2749e8f643565 -- Anna’s Archive.pdf",
    sizeBytes: 31140506,
    pages: 926,
    year: 2025,
    publisher: "Dunod",
    description:
      "Le cours complet de physique MPSI-MP2I : notions, démonstrations, méthodes et exercices d’application.",
    topics: ["Cours complet", "Physique", "Exercices"],
    tone: "butter",
    featured: true,
  },
];

export const BOOKS: readonly Book[] = [...LOCAL_BOOKS, ...CPGEISTES_BOOKS];

export const BOOK_COUNT = BOOKS.length;

export function getBookBySlug(slug: string) {
  return BOOKS.find((book) => book.slug === slug) ?? null;
}

export function getLocalBookBySlug(slug: string) {
  const book = getBookBySlug(slug);
  return book && book.provider === "local" ? book : null;
}

export function toBookFilterItem(book: Book): BookFilterItem {
  return {
    kind: book.kind,
    subject: book.subject,
    levels: book.levels,
    search: [
      book.title,
      book.subtitle ?? "",
      book.author ?? "",
      book.description ?? "",
      ...(book.topics ?? []),
      book.subject,
      book.kind,
      book.provider === "local" ? book.filename : "",
    ]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""),
  };
}

export function getBookFilterItems() {
  return BOOKS.map(toBookFilterItem);
}

export function getFilteredBooks(filters: BookFilters) {
  return BOOKS.filter((book) => matchesBookFilterItem(toBookFilterItem(book), filters));
}

export type BookGroup = {
  subject: BookSubject;
  books: Book[];
};

/** Regroupe les livres par matière, dans l’ordre officiel des matières. */
export function groupBooksBySubject(books: readonly Book[]): BookGroup[] {
  return BOOK_SUBJECTS.map((subject) => ({
    subject,
    books: books.filter((book) => book.subject === subject),
  })).filter((group) => group.books.length > 0);
}

export {
  BOOK_FORMAT_LABELS,
  CPGEISTES_LIBRARY_URL,
  formatBookPages,
  formatBookSize,
  getBookDownloadHref,
  getBookOpenHref,
} from "./book-display";

export type BookTotals = {
  books: number;
  local: number;
  external: number;
  pdf: number;
  djvu: number;
  /** Pages connues des seuls fichiers locaux. */
  pages: number;
  /** Taille connue des seuls fichiers locaux. */
  sizeBytes: number;
};

export function getBookTotals(books: readonly Book[] = BOOKS): BookTotals {
  return books.reduce<BookTotals>(
    (totals, book) => ({
      books: totals.books + 1,
      local: totals.local + (book.provider === "local" ? 1 : 0),
      external: totals.external + (book.provider === "cpgeistes" ? 1 : 0),
      pdf: totals.pdf + (book.provider === "local" && book.format === "pdf" ? 1 : 0),
      djvu: totals.djvu + (book.provider === "local" && book.format === "djvu" ? 1 : 0),
      pages: totals.pages + (book.provider === "local" ? (book.pages ?? 0) : 0),
      sizeBytes: totals.sizeBytes + (book.provider === "local" ? book.sizeBytes : 0),
    }),
    { books: 0, local: 0, external: 0, pdf: 0, djvu: 0, pages: 0, sizeBytes: 0 },
  );
}
