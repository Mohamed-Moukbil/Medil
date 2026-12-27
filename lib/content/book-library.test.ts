import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  BOOKS,
  BOOK_COUNT,
  formatBookPages,
  formatBookSize,
  getBookBySlug,
  getBookDownloadHref,
  getBookFilterItems,
  getBookOpenHref,
  getBookTotals,
  getFilteredBooks,
  getLocalBookBySlug,
  groupBooksBySubject,
  toBookFilterItem,
  type ExternalBook,
  type LocalBook,
} from "./book-library";
import {
  BOOK_KINDS,
  BOOK_LEVELS,
  BOOK_SUBJECTS,
  EMPTY_BOOK_FILTERS,
  bookFilterHref,
  computeBookFacetCounts,
  countActiveBookFilters,
  parseBookFilters,
} from "./book-filter-state";

const BOOKS_DIR = path.resolve(process.cwd(), "books");
const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const HAS_LOCAL_BOOKS = existsSync(BOOKS_DIR);
const LOCAL_BOOKS = BOOKS.filter((book): book is LocalBook => book.provider === "local");
const EXTERNAL_BOOKS = BOOKS.filter(
  (book): book is ExternalBook => book.provider === "cpgeistes",
);

describe("catalogue de la bibliothèque", () => {
  it("expose 10 livres locaux et 86 livres CPGEistes, sans entrée factice", () => {
    expect(BOOKS).toHaveLength(96);
    expect(BOOK_COUNT).toBe(96);
    expect(LOCAL_BOOKS).toHaveLength(10);
    expect(EXTERNAL_BOOKS).toHaveLength(86);

    const totals = getBookTotals();
    expect(totals.books).toBe(96);
    expect(totals.local).toBe(10);
    expect(totals.external).toBe(86);
    expect(totals.pdf).toBe(9);
    expect(totals.djvu).toBe(1);
    expect(totals.pages).toBe(
      LOCAL_BOOKS.reduce((sum, book) => sum + (book.pages ?? 0), 0),
    );
    expect(totals.sizeBytes).toBe(
      LOCAL_BOOKS.reduce((sum, book) => sum + book.sizeBytes, 0),
    );

    // Les livres externes n’ont ni taille, ni pages, ni format inventés.
    const externalTotals = getBookTotals(EXTERNAL_BOOKS);
    expect(externalTotals).toMatchObject({
      books: 86,
      local: 0,
      external: 86,
      pdf: 0,
      djvu: 0,
      pages: 0,
      sizeBytes: 0,
    });
    for (const book of EXTERNAL_BOOKS) {
      expect("format" in book, book.slug).toBe(false);
      expect("filename" in book, book.slug).toBe(false);
      expect("sizeBytes" in book, book.slug).toBe(false);
      expect("pages" in book, book.slug).toBe(false);
      expect(book.description, book.slug).toBeUndefined();
      expect(book.topics, book.slug).toBeUndefined();
    }
  });

  it("fait correspondre les livres locaux au dossier books/ quand il est présent", () => {
    expect(new Set(LOCAL_BOOKS.map((book) => book.filename)).size).toBe(10);
    expect(LOCAL_BOOKS.filter((book) => book.format === "djvu")).toHaveLength(1);

    // Le dossier books/ est local (non versionné) : les fichiers sont servis
    // depuis R2 en production. Quand il est présent, on vérifie qu'il
    // correspond exactement aux livres locaux du catalogue.
    if (!HAS_LOCAL_BOOKS) return;

    const filesOnDisk = readdirSync(BOOKS_DIR).filter((file) =>
      /\.(pdf|djvu)$/i.test(file),
    );
    expect([...LOCAL_BOOKS.map((book) => book.filename)].sort()).toEqual(
      filesOnDisk.sort(),
    );

    for (const book of LOCAL_BOOKS) {
      const stats = statSync(path.join(BOOKS_DIR, book.filename));
      expect(stats.isFile(), book.filename).toBe(true);
      expect(stats.size, `taille de ${book.filename}`).toBe(book.sizeBytes);
    }
  });

  it("affiche une vraie couverture pour chaque livre, stockée dans public/", () => {
    const coverPaths = new Set<string>();
    for (const book of BOOKS) {
      expect(book.coverSrc, book.slug).toBe(`/books/covers/${book.slug}.webp`);
      expect(coverPaths.has(book.coverSrc), book.slug).toBe(false);
      coverPaths.add(book.coverSrc);

      const coverFile = path.join(PUBLIC_DIR, book.coverSrc);
      expect(existsSync(coverFile), `couverture manquante : ${book.coverSrc}`).toBe(
        true,
      );
      const stats = statSync(coverFile);
      expect(stats.isFile(), book.coverSrc).toBe(true);
      expect(stats.size, `couverture vide : ${book.coverSrc}`).toBeGreaterThan(1000);
    }
    expect(coverPaths.size).toBe(96);
  });

  it("ne contient que des slugs uniques et des métadonnées valides", () => {
    const slugs = new Set<string>();
    const driveIds = new Set<string>();
    let booksWithoutLevel = 0;

    for (const book of BOOKS) {
      expect(book.slug).toMatch(/^[a-z0-9-]+$/);
      expect(slugs.has(book.slug), `slug dupliqué : ${book.slug}`).toBe(false);
      slugs.add(book.slug);

      expect(getBookBySlug(book.slug)).toBe(book);
      expect(book.title.trim().length).toBeGreaterThan(0);
      expect(BOOK_SUBJECTS).toContain(book.subject);
      expect(BOOK_KINDS.map((kind) => kind.id)).toContain(book.kind);
      expect(new Set(book.levels).size).toBe(book.levels.length);
      for (const level of book.levels) {
        expect(BOOK_LEVELS).toContain(level);
      }
      if (book.levels.length === 0) booksWithoutLevel += 1;

      if (book.author !== undefined) {
        expect(book.author.trim().length, book.slug).toBeGreaterThan(0);
      }
      if (book.topics !== undefined) {
        expect(book.topics.length, book.slug).toBeGreaterThan(0);
      }

      if (book.provider === "local") {
        expect(book.author, book.slug).toBeTruthy();
        expect(book.description, book.slug).toBeTruthy();
        expect(book.levels.length, book.slug).toBeGreaterThan(0);
        expect(["pdf", "djvu"]).toContain(book.format);
        expect(book.sizeBytes, book.slug).toBeGreaterThan(0);
        if (book.publisher !== undefined) {
          expect(book.publisher.trim().length, book.slug).toBeGreaterThan(0);
        }
        if (book.year !== undefined) {
          expect(book.year, book.slug).toBeGreaterThan(1900);
        }
        expect(getLocalBookBySlug(book.slug)).toBe(book);
        expect(getBookOpenHref(book)).toBe(`/api/books/${book.slug}`);
        expect(getBookDownloadHref(book)).toBe(`/api/books/${book.slug}?download=1`);
      } else {
        expect(book.driveId).toMatch(/^[A-Za-z0-9_-]{10,}$/);
        expect(driveIds.has(book.driveId), `Drive dupliqué : ${book.driveId}`).toBe(
          false,
        );
        driveIds.add(book.driveId);
        expect(getLocalBookBySlug(book.slug)).toBeNull();
        expect(getBookOpenHref(book)).toBe(
          `https://drive.google.com/file/d/${book.driveId}/view`,
        );
        expect(getBookDownloadHref(book)).toBe(
          `https://drive.google.com/uc?export=download&id=${book.driveId}`,
        );
      }
    }

    expect(slugs.size).toBe(96);
    expect(driveIds.size).toBe(86);
    // Seule une poignée d’ouvrages hors filière précise n’a pas de niveau.
    expect(booksWithoutLevel).toBeGreaterThan(0);
    expect(booksWithoutLevel).toBeLessThan(10);
    expect(getBookBySlug("livre-inexistant")).toBeNull();
    expect(getLocalBookBySlug("livre-inexistant")).toBeNull();
  });

  it("formate les tailles et les pages", () => {
    expect(formatBookSize(5_120_290)).toBe("4,9 Mo");
    expect(formatBookSize(1024 * 1024 * 1024)).toBe("1 024 Mo");
    expect(formatBookPages(368)).toBe("368 p.");
    expect(formatBookPages(undefined)).toBeNull();
  });
});

describe("filtres de la bibliothèque", () => {
  it("parse, sérialise et replie les classes étoile", () => {
    const filters = parseBookFilters({
      kind: "oraux,cours",
      subject: "Physique,Maths",
      level: "MP*,PCSI*",
    });

    expect(filters).toEqual({
      kinds: ["cours", "oraux"],
      subjects: ["Maths", "Physique"],
      levels: ["PCSI", "MP"],
      q: "",
    });
    expect(bookFilterHref(filters)).toBe(
      "/bibliotheque?kind=cours%2Coraux&subject=Maths%2CPhysique&level=PCSI%2CMP",
    );
    expect(bookFilterHref(EMPTY_BOOK_FILTERS)).toBe("/bibliotheque");
    expect(parseBookFilters({})).toEqual(EMPTY_BOOK_FILTERS);
  });

  it("filtre les livres par type, matière et filière", () => {
    expect(getFilteredBooks(EMPTY_BOOK_FILTERS)).toHaveLength(96);

    const coursMaths = getFilteredBooks({
      kinds: ["cours"],
      subjects: ["Maths"],
      levels: [],
      q: "",
    });
    expect(coursMaths.length).toBeGreaterThan(0);
    expect(
      coursMaths.every((book) => book.kind === "cours" && book.subject === "Maths"),
    ).toBe(true);

    const mpsiPhysique = getFilteredBooks({
      kinds: ["cours", "exercices"],
      subjects: ["Physique"],
      levels: ["MPSI"],
      q: "",
    });
    expect(mpsiPhysique.length).toBeGreaterThan(0);
    expect(
      mpsiPhysique.every(
        (book) =>
          book.subject === "Physique" &&
          ["cours", "exercices"].includes(book.kind) &&
          book.levels.includes("MPSI"),
      ),
    ).toBe(true);

    const informatique = getFilteredBooks({
      kinds: [],
      subjects: ["Informatique"],
      levels: [],
      q: "",
    });
    expect(informatique).toHaveLength(1);
    expect(informatique.every((book) => book.subject === "Informatique")).toBe(true);

    expect(
      getFilteredBooks({ kinds: [], subjects: [], levels: ["MP2I"], q: "" }).some(
        (book) => book.subject === "Physique",
      ),
    ).toBe(true);

    // Une combinaison sans ouvrage retourne honnêtement une liste vide.
    expect(
      getFilteredBooks({ kinds: ["guides"], subjects: ["Physique"], levels: [], q: "" }),
    ).toEqual([]);

    const searched = getFilteredBooks({ ...EMPTY_BOOK_FILTERS, q: "analyse" });
    expect(searched.length).toBeGreaterThan(0);
    expect(searched.length).toBeLessThan(96);
    expect(getFilteredBooks({ ...EMPTY_BOOK_FILTERS, q: "terme-introuvable-xyz" })).toEqual([]);
  });

  it("groupe par matière dans l’ordre officiel sans matière vide", () => {
    const groups = groupBooksBySubject(BOOKS);
    expect(groups.map((group) => group.subject)).toEqual(
      BOOK_SUBJECTS.filter((subject) =>
        BOOKS.some((book) => book.subject === subject),
      ),
    );
    expect(groups.map((group) => group.subject)).toHaveLength(8);
    expect(groups.flatMap((group) => group.books)).toHaveLength(BOOK_COUNT);
    expect(
      groupBooksBySubject(
        getFilteredBooks({ kinds: ["guides"], subjects: ["Physique"], levels: [], q: "" }),
      ),
    ).toEqual([]);
  });

  it("calcule les facettes et les filtres actifs", () => {
    const items = getBookFilterItems();
    const filters = {
      kinds: ["oraux" as const],
      subjects: ["Maths" as const],
      levels: [],
      q: "",
    };
    const counts = computeBookFacetCounts(items, filters);

    expect(counts.totals.kinds).toBe(
      BOOKS.filter((book) => book.subject === "Maths").length,
    );
    expect(counts.totals.subjects).toBe(
      BOOKS.filter((book) => book.kind === "oraux").length,
    );
    expect(counts.totals.levels).toBe(
      BOOKS.filter((book) => book.kind === "oraux" && book.subject === "Maths").length,
    );
    expect(counts.bySubject.find((entry) => entry.subject === "Informatique")?.count).toBe(0);
    expect(counts.byKind.map((entry) => entry.kind)).toEqual(BOOK_KINDS.map((kind) => kind.id));
    expect(counts.byLevel.map((entry) => entry.level)).toEqual([...BOOK_LEVELS]);
    expect(counts.bySubject.map((entry) => entry.subject)).toEqual([...BOOK_SUBJECTS]);

    expect(
      Object.values(toBookFilterItem(BOOKS[0])).every((value) => value !== undefined),
    ).toBe(true);
    expect(countActiveBookFilters(EMPTY_BOOK_FILTERS)).toBe(0);
    expect(
      countActiveBookFilters({
        kinds: ["cours", "cours"],
        subjects: ["Maths", "Physique"],
        levels: ["MP"],
        q: "",
      }),
    ).toBe(4);
  });
});
