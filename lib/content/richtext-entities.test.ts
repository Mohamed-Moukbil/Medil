import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { renderRichText } from "./rich-text";
import { PRACTICE_EXERCISES } from "./practice-exercises";
import { PRACTICE_PROBLEMS } from "./practice-problems";

describe("rich text inline maths", () => {
  it("consumes inline-tex markup without leaking tags", () => {
    // Tous les chapitres MPSI et PCSI sont désormais au format riche :
    // le balisage inline-tex (ancien format compact, ex. statique des
    // fluides PCSI) est testé ici sur un extrait littéral. Le rendu doit
    // consommer le balisage sans le laisser fuir dans le HTML.
    const paragraph = String.raw`La pression atmosphérique vaut environ <span class="inline-tex" data-tex="1{,}013\times10^5\,\mathrm{Pa}"></span>. La pression mesurée par un manomètre est souvent une pression relative.`;
    const out = renderRichText(paragraph);

    expect(out).toContain('class="katex"');
    expect(out).not.toContain("data-tex");
    expect(out).not.toContain("inline-tex");
  });

  it("renders $...$ and $$...$$ math outside code blocks", () => {
    const paragraph = String.raw`Soit $n\ge 2$ et $x<0$, avec <code>echo $HOME</code>.`;
    const out = renderRichText(paragraph);

    expect(out).toContain('class="katex"');
    expect(out).toContain("<code>echo $HOME</code>");
    expect(out).not.toContain("katex-error");
    expect(out.replace(/<code>[\s\S]*?<\/code>/g, "")).not.toContain("$");
  });

  it("renders display math segments", () => {
    const out = renderRichText(String.raw`Calcul : $$\sum_{k=0}^{n} k = \frac{n(n+1)}{2}$$`);
    expect(out).toContain("katex-display");
    expect(out).not.toContain("katex-error");
    expect(out).not.toContain("$");
  });

  it("conserve les listes numérotées et l’attribut start des parties", () => {
    const input = String.raw`<p><strong>Partie A — Échauffement</strong></p><ol><li>Calculer $1+1$.</li><li>En déduire $2$.</li></ol><p><strong>Partie B — Approfondissement</strong></p><ol start="3"><li>Généraliser.</li></ol>`;
    const out = renderRichText(input);

    expect(out).toContain("<strong>Partie A — Échauffement</strong>");
    expect(out).toContain('<ol start="3">');
    expect((out.match(/<li>/g) ?? []).length).toBe(3);
    expect(out).not.toContain("katex-error");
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

  it("ne laisse aucune erreur KaTeX ni balise brute dans les exercices et problèmes", () => {
    const fields = (item: {
      id: string;
      statement?: string;
      hint?: string;
    }): Array<[string, string | undefined]> => [
      [`${item.id} statement`, item.statement],
      [`${item.id} hint`, item.hint],
    ];

    for (const exercise of PRACTICE_EXERCISES) {
      for (const [label, value] of fields(exercise)) {
        if (!value) continue;
        const out = renderRichText(value);
        expect(out, label).not.toContain("katex-error");
        expect(out, label).not.toContain("data-tex");
        expect(out.replace(/<code>[\s\S]*?<\/code>/g, ""), label).not.toContain("$");
      }
    }
    for (const problem of PRACTICE_PROBLEMS) {
      for (const [label, value] of fields(problem)) {
        if (!value) continue;
        const out = renderRichText(value);
        expect(out, label).not.toContain("katex-error");
        expect(out, label).not.toContain("data-tex");
        expect(out.replace(/<code>[\s\S]*?<\/code>/g, ""), label).not.toContain("$");
      }
    }
  });
});
