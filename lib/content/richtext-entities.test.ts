import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderRichText } from "./rich-text";
import { PHYSIQUE_CHIMIE_SEMESTER_2 } from "./physique-chimie-semestre-2";

describe("rich text inline maths", () => {
  it("consumes inline-tex markup without leaking tags", () => {
    // Premier paragraphe compact contenant un span inline-tex (les chapitres
    // convertis au format riche n’ont plus de sections compactes ; le premier
    // semestre est entièrement riche, d’où le second semestre) : le rendu
    // doit consommer le balisage sans le laisser fuir dans le HTML.
    const paragraph = PHYSIQUE_CHIMIE_SEMESTER_2.flatMap((c) =>
      c.sections.flatMap((s) => s.paragraphs),
    ).find((p) => p.includes("inline-tex"))!;
    expect(paragraph).toBeDefined();
    const out = renderRichText(paragraph);

    expect(out).toContain('class="katex"');
    expect(out).not.toContain("data-tex");
    expect(out).not.toContain("inline-tex");
  });

  it("renders comparisons in notes", () => {
    const note = PHYSIQUE_CHIMIE_SEMESTER_2.flatMap((c) =>
      c.sections.map((s) => s.note),
    ).find((n) => n.includes("Q_s"))!;
    const out = renderRichText(note);

    expect(out).toContain('class="katex"');
    expect(out).not.toContain("data-tex");
    expect(out).not.toContain("inline-tex");
  });
});
