import rawContent from "./maths-nombres-reels-suites.json";
import type {
  MathsRichBlock,
  MathsRichBlockType,
  MathsRichChapterContent,
  MathsRichSection,
  MathsRichSubsection,
} from "./maths-rich-types";

/**
 * Chapitre « Nombres réels et suites numériques ».
 *
 * Le JSON éditorial (`maths-nombres-reels-suites.json`) est découpé en pages
 * (`pages` → `chapitre` / `section` / `blocs` en LaTeX « prose » :
 * `itemize`, `\textbf`, illustrations imbriquées…). Ce module le
 * normalise vers `MathsRichChapterContent`, comme pour les chapitres
 * précédents : les pages sont regroupées par chapitre (parties), chaque page
 * devient une sous-partie, et le formulaire de synthèse est ajouté en
 * dernière partie.
 */

type RawIllustration = {
  id?: string;
  titre?: string;
  legende_latex?: string;
  svg?: string;
};

type RawBlock = {
  type: string;
  titre?: string;
  contenu_latex?: string;
  illustration?: RawIllustration;
};

type RawPage = {
  page_numero: number;
  chapitre: string;
  section: string;
  blocs: RawBlock[];
};

type RawChapter = {
  pages: RawPage[];
  formulaire_synthese_mpsi?: {
    arbre_decision_convergence?: string[];
    identites_remarquables_latex?: Record<string, string>;
  };
};

const BLOCK_TYPES: Record<string, MathsRichBlockType> = {
  definition: "definition",
  proposition: "proposition",
  lemme: "proposition",
  theoreme: "theorem",
  demonstration: "proof",
  methode: "method",
  remarque_bertault: "remark",
  detail_troesch: "remark",
  attention: "warning",
  exemple: "example",
  exercice_corrige: "exercise",
  introduction: "text",
};

/** Remplace `\textbf{…}` / `\emph{…}` (accolades équilibrées) par du Markdown léger. */
function convertBracedCommand(value: string, command: "textbf" | "emph" | "textit") {
  const marker = `\\${command}{`;
  const open = command === "textbf" ? "**" : "*";
  let result = value;

  for (;;) {
    const start = result.indexOf(marker);
    if (start === -1) return result;

    let depth = 0;
    let end = -1;
    for (let index = start + marker.length - 1; index < result.length; index += 1) {
      if (result[index] === "{") depth += 1;
      else if (result[index] === "}") {
        depth -= 1;
        if (depth === 0) {
          end = index;
          break;
        }
      }
    }
    if (end === -1) return result;

    const inner = result.slice(start + marker.length, end);
    result = `${result.slice(0, start)}${open}${inner}${open}${result.slice(end + 1)}`;
  }
}

/**
 * Convertit le LaTeX « prose » du JSON éditorial vers le dialecte lu par
 * `renderCourseText` (listes `-` / `1.`, `**gras**`, `*italique*`). Les
 * segments mathématiques `$…$` / `$$…$$` sont protégés pendant la conversion,
 * puis restitués tels quels.
 */
function normalizeRichText(value: string | undefined): string | undefined {
  if (!value) return undefined;

  // `\begin{align*}…\end{align*}` nu devient un bloc `aligned` KaTeX.
  const aligned = value.replace(
    /\\begin\{align\*?\}([\s\S]+?)\\end\{align\*?\}/g,
    (_, body: string) => `$$\n\\begin{aligned}${body}\\end{aligned}\n$$`,
  );

  const segments: string[] = [];
  const protect = (full: string) => {
    segments.push(full);
    return `\u0000medil-math-${segments.length - 1}\u0000`;
  };
  let text = aligned
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, expression: string) => protect(`$$${expression}$$`))
    .replace(/\$([^$]+?)\$/g, (_, expression: string) => protect(`$${expression}$`));

  // Listes LaTeX → listes Markdown (pile pour les listes imbriquées et pour
  // absorber les fermetures dépareillées du JSON source).
  const listStack: { ordered: boolean; counter: number }[] = [];
  text = text.replace(
    /\\begin\{(itemize|enumerate)\}|\\end\{(?:itemize|enumerate)\}|\\item\b/g,
    (_match, env?: string) => {
      if (env) {
        listStack.push({ ordered: env === "enumerate", counter: 0 });
        return "\n";
      }
      if (_match.startsWith("\\end")) {
        listStack.pop();
        return "\n";
      }
      const current = listStack[listStack.length - 1];
      if (current?.ordered) {
        current.counter += 1;
        return `\n${current.counter}. `;
      }
      return "\n- ";
    },
  );

  text = text
    .replace(/\\begin\{center\}|\\end\{center\}/g, "\n")
    .replace(/\\(?:medskip|smallskip|bigskip|noindent|par)\b/g, "\n")
    .replace(/\\\\/g, "\n");

  text = convertBracedCommand(text, "textbf");
  text = convertBracedCommand(text, "emph");
  text = convertBracedCommand(text, "textit");

  const restored = text.replace(
    /\u0000medil-math-(\d+)\u0000/g,
    (_, index: string) => segments[Number(index)] ?? "",
  );

  return restored.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

function normalizeBlock(block: RawBlock): MathsRichBlock {
  if (block.type === "illustration") {
    const illustration = block.illustration;
    return {
      type: "illustration",
      title: normalizeRichText(illustration?.titre ?? block.titre),
      caption: normalizeRichText(illustration?.legende_latex),
      description: normalizeRichText(block.contenu_latex),
      svg: illustration?.svg,
    };
  }

  // Les blocs `text` n'affichent pas de titre : préfixer celui de l'introduction.
  const content =
    block.type === "introduction" && block.titre
      ? normalizeRichText(`**${block.titre}**\n\n${block.contenu_latex ?? ""}`)
      : normalizeRichText(block.contenu_latex);

  return {
    type: BLOCK_TYPES[block.type] ?? "text",
    label: block.type === "exercice_corrige" ? "Exercice corrigé" : undefined,
    title: block.titre ? normalizeRichText(block.titre) : undefined,
    ...(block.type === "exercice_corrige" ? { statement: content } : { content }),
  };
}

function normalizePage(page: RawPage): MathsRichSubsection {
  const splitAt = page.section.indexOf(". ");

  return {
    id: splitAt > 0 ? page.section.slice(0, splitAt) : String(page.page_numero),
    title:
      splitAt > 0
        ? (normalizeRichText(page.section.slice(splitAt + 2)) ?? page.section)
        : page.section,
    blocks: page.blocs.map(normalizeBlock),
  };
}

/** « Chapitre I : L'ensemble ℝ des nombres réels » → id « I », titre du reste. */
function chapterHeading(chapitre: string): { id: string; title: string } {
  const match = chapitre.match(/^Chapitre\s+(\S+)\s*:\s*(.+)$/);
  if (!match) return { id: chapitre, title: chapitre };
  return { id: match[1], title: match[2] };
}

const source = rawContent as unknown as RawChapter;

const sections: MathsRichSection[] = [];
for (const page of source.pages) {
  const last = sections[sections.length - 1];
  if (last && last.title === chapterHeading(page.chapitre).title) {
    last.subsections.push(normalizePage(page));
  } else {
    const { id, title } = chapterHeading(page.chapitre);
    sections.push({ id, title, subsections: [normalizePage(page)] });
  }
}

const formulaire = source.formulaire_synthese_mpsi;
if (formulaire) {
  const identites = Object.entries(formulaire.identites_remarquables_latex ?? {}).map(
    ([key, value]) =>
      `- **${key.replace(/_/g, " ").replace(/^./, (letter) => letter.toUpperCase())}** : ${value}`,
  );
  const content = [...(formulaire.arbre_decision_convergence ?? []), "", ...identites].join(
    "\n",
  );

  sections.push({
    id: String(sections.length + 1),
    title: "Formulaire récapitulatif",
    subsections: [
      {
        id: `${sections.length + 1}.1`,
        title: "Formulaire récapitulatif — Nombres réels et suites numériques",
        blocks: [
          {
            type: "method",
            title: "Formulaire récapitulatif",
            content: normalizeRichText(content),
          },
        ],
      },
    ],
  });
}

export const MATHS_NOMBRES_REELS_SUITES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
