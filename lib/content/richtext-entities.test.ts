import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderRichText } from "./rich-text";
import { PHYSIQUE_CHIMIE_SEMESTER_1 } from "./physique-chimie-semestre-1";
import { PHYSIQUE_CHIMIE_SEMESTER_2 } from "./physique-chimie-semestre-2";

describe("rich text inline maths", () => {
  it("consumes inline-tex markup without leaking tags", () => {
    const paragraph = PHYSIQUE_CHIMIE_SEMESTER_1.flatMap((c) =>
      c.sections.flatMap((s) => s.paragraphs),
    ).find((p) => p.includes("\\xi&lt;1"))!;
    const out = renderRichText(paragraph);

    expect(out).toContain('class="katex"');
    expect(out).not.toContain("data-tex");
    expect(out).not.toContain("inline-tex");
    expect(out).not.toContain("</span>. Dans");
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
