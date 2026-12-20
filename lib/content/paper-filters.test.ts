import { describe, expect, it } from "vitest";
import {
  EMPTY_PAPER_FILTERS,
  computePaperFacetCounts,
  countActivePaperFilters,
  filterPaperItems,
  matchesPaperFilters,
  paperFilterHref,
  paperFilterSearchParams,
  parsePaperFilters,
  toPaperFilterItem,
  type PaperFilterItem,
} from "./paper-filters";

const ITEMS: PaperFilterItem[] = [
  {
    id: "ccinp-2026-maths-mp",
    school: "CCINP",
    subject: "Maths",
    track: "MP",
    year: 2026,
    correction: true,
    search: "epreuve de mathematiques ccinp mp 2026",
  },
  {
    id: "ccinp-2025-physique-mp",
    school: "CCINP",
    subject: "Physique",
    track: "MP",
    year: 2025,
    correction: false,
    search: "epreuve de physique ccinp mp 2025",
  },
  {
    id: "x-ens-2026-info-mpi",
    school: "X/ENS",
    subject: "Informatique",
    track: "MPI",
    year: 2026,
    correction: false,
    search: "epreuve d informatique x/ens mpi 2026",
  },
  {
    id: "mines-2024-maths-psi",
    school: "Mines-Ponts",
    subject: "Maths",
    track: "PSI",
    year: 2024,
    correction: true,
    search: "epreuve de mathematiques mines-ponts psi 2024",
  },
];

const OPTIONS = {
  schools: ["X/ENS", "Mines-Ponts", "Centrale", "CCINP", "e3a"],
  subjects: ["Maths", "Physique", "Informatique"] as const,
  tracks: ["MP", "MP*", "MPI", "MPI*", "PC", "PC*", "PSI", "PSI*"],
  years: [2026, 2025, 2024, 2023],
};

describe("paper filters", () => {
  it("builds a normalized searchable item", () => {
    const item = toPaperFilterItem({
      id: "x",
      school: "CCINP",
      subject: "Physique",
      track: "MP",
      year: 2026,
      correction: true,
      title: "Épreuve de physique-chimie",
      short: "CC",
    });

    expect(item.search).toBe("epreuve de physique-chimie ccinp cc physique mp 2026");
  });

  it("parses repeated and comma-separated values in option order", () => {
    const filters = parsePaperFilters(
      {
        school: ["CCINP", "X/ENS"],
        subject: "Maths,Physique",
        track: "PSI,MP",
        year: "2024,2026,2025",
        corrected: "1",
        q: "  physique  ",
      },
      OPTIONS,
    );

    expect(filters).toEqual({
      schools: ["X/ENS", "CCINP"],
      subjects: ["Maths", "Physique"],
      tracks: ["MP", "PSI"],
      years: [2026, 2025, 2024],
      corrected: true,
      q: "physique",
    });
  });

  it("drops unknown values and invalid years", () => {
    const filters = parsePaperFilters(
      {
        school: "Polytechnique",
        subject: "Chimie",
        track: "ECT",
        year: "abc,0",
        corrected: "false",
      },
      OPTIONS,
    );

    expect(filters).toEqual(EMPTY_PAPER_FILTERS);
  });

  it("combines values with OR inside a facet and AND across facets", () => {
    const filters = parsePaperFilters(
      { school: "CCINP,X/ENS", year: "2026", subject: "Maths,Informatique" },
      OPTIONS,
    );

    expect(filterPaperItems(ITEMS, filters).map((item) => item.id)).toEqual([
      "ccinp-2026-maths-mp",
      "x-ens-2026-info-mpi",
    ]);
  });

  it("supports the corrected and text filters", () => {
    const corrected = parsePaperFilters({ corrected: "1" }, OPTIONS);
    expect(filterPaperItems(ITEMS, corrected).map((item) => item.id)).toEqual([
      "ccinp-2026-maths-mp",
      "mines-2024-maths-psi",
    ]);

    const search = parsePaperFilters({ q: "physique" }, OPTIONS);
    expect(filterPaperItems(ITEMS, search).map((item) => item.id)).toEqual(["ccinp-2025-physique-mp"]);
  });

  it("matches accents and case through the normalized query", () => {
    const filters = { ...EMPTY_PAPER_FILTERS, q: "ÉPREUVE" };
    expect(filterPaperItems(ITEMS, filters)).toHaveLength(4);
    expect(matchesPaperFilters(ITEMS[0], filters)).toBe(true);
  });

  it("counts every active value", () => {
    expect(countActivePaperFilters(EMPTY_PAPER_FILTERS)).toBe(0);
    expect(
      countActivePaperFilters({
        schools: ["CCINP", "X/ENS"],
        subjects: ["Maths"],
        tracks: ["MP"],
        years: [2026],
        corrected: true,
        q: "maths",
      }),
    ).toBe(7);
  });

  it("serializes filters in a stable order and only includes page 2+", () => {
    const filters = {
      schools: ["X/ENS", "CCINP"],
      subjects: ["Maths" as const],
      tracks: ["MP"],
      years: [2026, 2025],
      corrected: true,
      q: "épreuve",
    };

    const params = paperFilterSearchParams(filters);
    expect(params.get("school")).toBe("X/ENS,CCINP");
    expect(params.get("subject")).toBe("Maths");
    expect(params.get("track")).toBe("MP");
    expect(params.get("year")).toBe("2026,2025");
    expect(params.get("corrected")).toBe("1");
    expect(params.get("q")).toBe("épreuve");
    expect(params.get("page")).toBeNull();

    expect(paperFilterHref(filters, { page: 1 })).toContain("school=X%2FENS%2CCCINP");
    expect(paperFilterHref(filters, { page: 3 })).toContain("page=3");
    expect(paperFilterHref(EMPTY_PAPER_FILTERS)).toBe("/concours#sujets");
  });

  it("counts every facet while ignoring only its own filter", () => {
    const empty = computePaperFacetCounts(ITEMS, EMPTY_PAPER_FILTERS);
    expect(empty.schools.total).toBe(4);
    expect(empty.schools.counts).toEqual({ CCINP: 2, "X/ENS": 1, "Mines-Ponts": 1 });
    expect(empty.subjects.counts).toEqual({ Maths: 2, Physique: 1, Informatique: 1 });
    expect(empty.tracks.counts).toEqual({ MP: 2, MPI: 1, PSI: 1 });
    expect(empty.years.counts).toEqual({ 2026: 2, 2025: 1, 2024: 1 });

    const filters = { ...EMPTY_PAPER_FILTERS, schools: ["CCINP"], years: [2026] };
    const counts = computePaperFacetCounts(ITEMS, filters);

    // Sans le filtre concours, mais avec l’année 2026 : X/ENS et CCINP.
    expect(counts.schools.total).toBe(2);
    expect(counts.schools.counts).toEqual({ CCINP: 1, "X/ENS": 1 });
    // Sans l’année, mais avec CCINP : 2026 et 2025.
    expect(counts.years.total).toBe(2);
    expect(counts.years.counts).toEqual({ 2026: 1, 2025: 1 });
    // Les autres facettes conservent tous les filtres actifs.
    expect(counts.subjects.total).toBe(1);
    expect(counts.subjects.counts).toEqual({ Maths: 1 });
    expect(counts.tracks.counts).toEqual({ MP: 1 });
  });
});
