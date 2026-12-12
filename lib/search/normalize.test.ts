import { describe, expect, it } from "vitest";

import { normalizeSearch, toFts5Query } from "./normalize";

describe("normalizeSearch", () => {
  it("lowercases and strips French accents", () => {
    expect(normalizeSearch("Réduction des endomorphismes")).toBe("reduction des endomorphismes");
    expect(normalizeSearch("Algèbre — Méthode")).toBe("algebre — methode");
  });
});

describe("toFts5Query", () => {
  it("quotes every token as a prefix", () => {
    expect(toFts5Query("réduction endomorphismes")).toBe('"reduction"* "endomorphismes"*');
  });

  it("drops punctuation and FTS operators", () => {
    expect(toFts5Query('MP* "algèbre" - cours')).toBe('"mp"* "algebre"* "cours"*');
  });

  it("returns an empty string when there is no searchable token", () => {
    expect(toFts5Query("  —  ")).toBe("");
  });
});
