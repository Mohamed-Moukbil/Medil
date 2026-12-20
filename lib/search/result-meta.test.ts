import { describe, expect, it } from "vitest";
import {
  POPULAR_SEARCH_QUERIES,
  SEARCH_RESULT_META,
  SEARCH_RESULT_TYPES,
  groupSearchResults,
  isSearchResultType,
  searchResultHref,
} from "./result-meta";
import type { SearchResult } from "@/lib/content/types";

describe("search result metadata", () => {
  it("covers every result type with a label and an icon", () => {
    for (const type of SEARCH_RESULT_TYPES) {
      expect(SEARCH_RESULT_META[type].label.length).toBeGreaterThan(0);
      expect(SEARCH_RESULT_META[type].singular.length).toBeGreaterThan(0);
      expect(SEARCH_RESULT_META[type].icon.length).toBeGreaterThan(0);
    }
  });

  it("keeps the popular searches without duplicates", () => {
    expect(new Set(POPULAR_SEARCH_QUERIES).size).toBe(POPULAR_SEARCH_QUERIES.length);
  });

  it("validates result type query parameters", () => {
    expect(isSearchResultType("book")).toBe(true);
    expect(isSearchResultType("chapter")).toBe(true);
    expect(isSearchResultType("unknown")).toBe(false);
    expect(isSearchResultType(undefined)).toBe(false);
  });

  it("maps every type and id to the right route", () => {
    expect(searchResultHref("course", "algebre-lineaire")).toBe("/cours/algebre-lineaire");
    expect(searchResultHref("chapter", "maths-mpsi-mp2i/nombres-complexes")).toBe(
      "/cours/maths-mpsi-mp2i/nombres-complexes",
    );
    expect(searchResultHref("exercise", "nilpotente-inversible")).toBe(
      "/exercices/nilpotente-inversible",
    );
    expect(searchResultHref("problem", "prob001")).toBe("/problemes/prob001");
    expect(searchResultHref("paper", "x-ens-2025-maths-a")).toBe(
      "/concours/x-ens-2025-maths-a",
    );
    expect(searchResultHref("concours", "x-ens")).toBe("/concours/x-ens");
    expect(searchResultHref("ecole", "polytechnique")).toBe("/ecoles/polytechnique");
    expect(searchResultHref("book", "gourdon-algebre-probabilites")).toBe(
      "/bibliotheque#book-gourdon-algebre-probabilites",
    );
    expect(searchResultHref("resource", "bibmath-cours")).toBe(
      "/ressources#resource-bibmath-cours",
    );
    expect(searchResultHref("thread", "bien-choisir-ses-colleurs")).toBe(
      "/forum/bien-choisir-ses-colleurs",
    );
  });

  it("groups results in the fixed display order and omits empty groups", () => {
    const results: SearchResult[] = [
      { type: "book", id: "b", title: "Livre", meta: "", score: 1 },
      { type: "course", id: "c", title: "Cours", meta: "", score: 2 },
      { type: "problem", id: "p", title: "Problème", meta: "", score: 1.5 },
      { type: "book", id: "b2", title: "Autre livre", meta: "", score: 0.5 },
    ];

    const groups = groupSearchResults(results);
    expect(groups.map((group) => group.type)).toEqual(["course", "problem", "book"]);
    expect(groups[2].results.map((result) => result.id)).toEqual(["b", "b2"]);
  });
});
