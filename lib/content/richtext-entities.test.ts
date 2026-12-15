import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderRichText } from "./rich-text";
import { PHYSIQUE_CHIMIE_PCSI_CHAPTERS } from "./physique-chimie-pcsi";

describe("rich text inline maths", () => {
  it("consumes inline-tex markup without leaking tags", () => {
    // Les chapitres MPSI des deux semestres sont désormais au format riche :
    // le balisage inline-tex subsiste dans les chapitres compacts PCSI
    // (statique des fluides, chimie organique…). Le rendu doit consommer
    // le balisage sans le laisser fuir dans le HTML.
    const compactTexts = PHYSIQUE_CHIMIE_PCSI_CHAPTERS.flatMap((chapter) =>
      chapter.sections.flatMap((section) => [
        ...section.paragraphs,
        section.note,
      ]),
    );
    const paragraph = compactTexts.find((p) => p.includes("inline-tex"))!;
    expect(paragraph).toBeDefined();
    const out = renderRichText(paragraph);

    expect(out).toContain('class="katex"');
    expect(out).not.toContain("data-tex");
    expect(out).not.toContain("inline-tex");
  });

  it("renders comparisons in notes", () => {
    // Ancienne note compacte « acide-base » (désormais chapitre riche) :
    // les entités &gt; / &lt; dans l’attribut data-tex doivent être
    // décodées puis rendues par KaTeX, sans fuite du balisage.
    const note = String.raw`Si <span class="inline-tex" data-tex="Q_s&gt;K_s"></span>, il y a précipitation ; si <span class="inline-tex" data-tex="Q_s&lt;K_s"></span>, le solide se dissout s’il est présent.`;
    const out = renderRichText(note);

    expect(out).toContain('class="katex"');
    expect(out).not.toContain("data-tex");
    expect(out).not.toContain("inline-tex");
    // Les signes > et < décodés sont rendus par KaTeX (classe mrel) :
    // leurs entités HTML dans le rendu mathématique sont attendues.
    expect(out).toContain('class="mrel"');
  });
});
