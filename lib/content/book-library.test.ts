import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  BOOKS,
  BOOK_COUNT,
  formatBookPages,
  formatBookSize,
  getBookBySlug,
  getBookFilterItems,
  getBookTotals,
  getFilteredBooks,
  groupBooksBySubject,
  toBookFilterItem,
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
const HAS_LOCAL_BOOKS = existsSync(BOOKS_DIR);

describe("catalogue de la bibliothèque", () => {
  it("expose exactement les 10 livres attendus, fichiers réels vérifiés localement", () => {
    expect(BOOKS).toHaveLength(10);
    expect(BOOK_COUNT).toBe(10);
    expect(new Set(BOOKS.map((book) => book.filename)).size).toBe(10);

    // Le dossier books/ est local (non versionné) : les fichiers sont servis
    // depuis R2 en production. Quand il est présent, on vérifie qu'il
    // correspond exactement au catalogue.
    if (!HAS_LOCAL_BOOKS) return;

    const filesOnDisk = readdirSync(BOOKS_DIR).filter((file) => /\.(pdf|djvu)$/i.test(file));
    expect([...BOOKS.map((book) => book.filename)].sort()).toEqual(filesOnDisk.sort());

    for (const book of BOOKS) {
      const stats = statSync(path.join(BOOKS_DIR, book.filename));
      expect(stats.isFile()).toBe(true);
      expect(stats.size, `taille de ${book.filename}`).toBe(book.sizeBytes);
    }
  });

  it("respecte les formats et les matières présentes dans books/", () => {
    const totals = getBookTotals();
    expect(totals.pdf).toBe(9);
    expect(totals.djvu).toBe(1);
    expect(BOOKS.filter((book) => book.format === "djvu")).toHaveLength(1);

    expect(BOOKS.some((book) => book.subject === "Maths")).toBe(true);
    expect(BOOKS.some((book) => book.subject === "Physique")).toBe(true);
    // Aucun livre d’informatique n’est inventé tant que books/ n’en contient pas.
    expect(BOOKS.some((book) => book.subject === "Informatique")).toBe(false);
  });

  it("ne contient que des entrées complètes avec des slugs uniques", () => {
    const slugs = new Set<string>();
    for (const book of BOOKS) {
      expect(book.slug).toMatch(/^[a-z0-9-]+$/);
      expect(slugs.has(book.slug), `slug dupliqué : ${book.slug}`).toBe(false);
      slugs.add(book.slug);

      expect(getBookBySlug(book.slug)).toBe(book);
      expect(book.title.trim().length).toBeGreaterThan(0);
      expect(book.author.trim().length).toBeGreaterThan(0);
      expect(book.description.trim().length).toBeGreaterThan(0);
      expect(book.levels.length, book.slug).toBeGreaterThan(0);
      expect(BOOK_SUBJECTS).toContain(book.subject);
      expect(BOOK_KINDS.map((kind) => kind.id)).toContain(book.kind);
      expect(BOOK_LEVELS).toContain(book.levels[0]);
      expect(["pdf", "djvu"]).toContain(book.format);
    }
    expect(getBookBySlug("livre-inexistant")).toBeNull();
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
    });
    expect(bookFilterHref(filters)).toBe(
      "/bibliotheque?kind=cours%2Coraux&subject=Maths%2CPhysique&level=PCSI%2CMP",
    );
    expect(bookFilterHref(EMPTY_BOOK_FILTERS)).toBe("/bibliotheque");
    expect(parseBookFilters({})).toEqual(EMPTY_BOOK_FILTERS);
  });

  it("filtre les livres par type, matière et filière", () => {
    expect(getFilteredBooks(EMPTY_BOOK_FILTERS)).toHaveLength(10);

    const coursMaths = getFilteredBooks({
      kinds: ["cours"],
      subjects: ["Maths"],
      levels: [],
    });
    expect(coursMaths.length).toBeGreaterThan(0);
    expect(
      coursMaths.every((book) => book.kind === "cours" && book.subject === "Maths"),
    ).toBe(true);

    const mpsiPhysique = getFilteredBooks({
      kinds: ["cours", "exercices"],
      subjects: ["Physique"],
      levels: ["MPSI"],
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

    // La matière Informatique reste sélectionnable mais honnêtement vide.
    expect(
      getFilteredBooks({ kinds: [], subjects: ["Informatique"], levels: [] }),
    ).toEqual([]);
    expect(
      getFilteredBooks({ kinds: [], subjects: [], levels: ["MP2I"] }).some(
        (book) => book.subject === "Physique",
      ),
    ).toBe(true);
  });

  it("groupe par matière dans l’ordre officiel sans matière vide", () => {
    const groups = groupBooksBySubject(BOOKS);
    expect(groups.map((group) => group.subject)).toEqual(["Maths", "Physique"]);
    expect(groups.flatMap((group) => group.books)).toHaveLength(BOOK_COUNT);
    expect(
      groupBooksBySubject(
        getFilteredBooks({ kinds: [], subjects: ["Informatique"], levels: [] }),
      ),
    ).toEqual([]);
  });

  it("calcule les facettes et les filtres actifs", () => {
    const items = getBookFilterItems();
    const filters = {
      kinds: ["oraux" as const],
      subjects: ["Maths" as const],
      levels: [],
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
      }),
    ).toBe(4);
  });
});
