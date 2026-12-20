import { describe, expect, it } from "vitest";
import {
  normalizeSearchDocument,
  scoreSearchMatch,
  scoreNormalizedSearchDocument,
  tokenizeSearchQuery,
} from "./match";

describe("search match scoring", () => {
  it("tokenizes accents, punctuation and repeated spaces", () => {
    expect(tokenizeSearchQuery("  Réduction — des   endomorphismes ")).toEqual([
      "reduction",
      "des",
      "endomorphismes",
    ]);
    expect(tokenizeSearchQuery("CCINP 2025")).toEqual(["ccinp", "2025"]);
    expect(tokenizeSearchQuery("!!!")).toEqual([]);
  });

  it("matches all tokens even when they are not contiguous", () => {
    const score = scoreSearchMatch(
      {
        title: "Sujet de mathématiques CCINP",
        meta: "CCINP · Maths · MP · 2025",
        body: "Épreuve de mathématiques",
      },
      "ccinp 2025",
    );

    expect(score).not.toBeNull();
    expect(score!).toBeGreaterThan(0.5);
  });

  it("returns null when a token is missing", () => {
    expect(
      scoreSearchMatch(
        { title: "Sujet CCINP", meta: "Maths · 2024", body: "" },
        "ccinp 2025",
      ),
    ).toBeNull();
  });

  it("ranks title phrase matches above body matches", () => {
    const titleMatch = scoreSearchMatch(
      { title: "Nombres complexes", body: "Chapitre de maths" },
      "nombres complexes",
    );
    const bodyMatch = scoreSearchMatch(
      { title: "Chapitre de maths", body: "Les nombres complexes et le plan" },
      "nombres complexes",
    );

    expect(titleMatch).not.toBeNull();
    expect(bodyMatch).not.toBeNull();
    expect(titleMatch!).toBeGreaterThan(bodyMatch!);
  });

  it("rewards an exact title match and ignores case or accents", () => {
    const exact = scoreSearchMatch({ title: "Réduction" }, "reduction");
    const partial = scoreSearchMatch({ title: "Réduction des matrices" }, "reduction");

    expect(exact).toBeGreaterThan(partial!);
  });

  it("scores pre-normalized documents identical to raw documents", () => {
    const raw = {
      title: "École polytechnique",
      meta: "Concours X/ENS · Palaiseau",
      body: "Filières MP, MPI, PC et PSI",
    };
    const normalized = normalizeSearchDocument(raw);

    expect(scoreNormalizedSearchDocument(normalized, "polytechnique X/ENS")).toBe(
      scoreSearchMatch(raw, "polytechnique X/ENS"),
    );
  });

  it("returns null for empty or punctuation-only queries", () => {
    expect(scoreSearchMatch({ title: "Cours" }, "   ")).toBeNull();
    expect(scoreSearchMatch({ title: "Cours" }, "!!!")).toBeNull();
  });
});
