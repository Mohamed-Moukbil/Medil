import rawContent from "./maths-calcul-differentiel-integral.json";
import type {
  MathsRichBlock,
  MathsRichBlockType,
  MathsRichChapterContent,
  MathsRichSubsection,
} from "./maths-rich-types";

/**
 * Chapitre « Techniques fondamentales de calcul différentiel et intégral ».
 *
 * Le JSON éditorial (`maths-calcul-differentiel-integral.json`, chapitres →
 * sections → blocs en LaTeX « prose » : `itemize`/`enumerate`, `\textbf`,
 * démonstrations en blocs à part entière, illustrations intégrées aux blocs…)
 * utilise un vocabulaire différent du format riche interne. Ce module le
 * normalise une fois pour toutes vers `MathsRichChapterContent`, comme pour
 * les chapitres « Nombres complexes » et « Compléments de calcul algébrique
 * et de trigonométrie » : conversion du texte en listes et gras Markdown
 * léger, illustrations rattachées à leur sous-partie.
 */

type RawBlock = {
  id?: string;
  type: string;
  titre?: string;
  contenu_latex?: string;
  legende_latex?: string;
  svg?: string;
};

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawBlock[];
};

type RawChapterPart = {
  numero: number;
  titre: string;
  introduction?: { contenu_latex?: string } | string;
  sections: RawSubsection[];
};

type RawChapter = {
  metadonnees: {
    sous_titre?: string;
    conventions?: {
      corps_de_base?: string;
      notations_classes?: string;
    };
  };
  chapitres: RawChapterPart[];
};

const BLOCK_TYPES: Record<string, MathsRichBlockType> = {
  definition: "definition",
  proposition: "proposition",
  theoreme: "theorem",
  corollaire: "corollary",
  demonstration: "proof",
  methode: "method",
  remarque: "remark",
  attention_piege: "warning",
  exemple: "example",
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

/**
 * `\begin{tabular}…` → bloc tableau HTML (`truth_table`, libellé surchargé).
 * Première ligne = en-tête ; les cellules gardent leur LaTeX `$…$`, normalisé
 * comme le reste du texte.
 */
function normalizeTabularBlock(block: RawBlock): MathsRichBlock | null {
  const tabular = block.contenu_latex?.match(
    /\\begin\{tabular\}\{[^}]*\}([\s\S]+?)\\end\{tabular\}/,
  );
  if (!tabular) return null;

  const rows = tabular[1]
    .replace(/\\hline/g, " ")
    .split(/\\\\/)
    .map((row) => row.split("&").map((cell) => normalizeRichText(cell.trim()) ?? ""))
    .filter((row) => row.some((cell) => cell.length > 0));

  if (rows.length < 2) return null;

  const [headers, ...dataRows] = rows;
  return {
    type: "truth_table",
    label: "Primitives usuelles",
    title: block.titre ? normalizeRichText(block.titre) : undefined,
    headers,
    rows: dataRows.map((row) => [
      ...row,
      ...Array.from({ length: Math.max(0, headers.length - row.length) }, () => ""),
    ]),
  };
}

function normalizeBlock(block: RawBlock): MathsRichBlock {
  const tabular = normalizeTabularBlock(block);
  if (tabular) return tabular;

  if (block.type === "illustration") {
    return {
      type: "illustration",
      title: normalizeRichText(block.titre),
      caption: normalizeRichText(block.legende_latex),
      description: normalizeRichText(block.titre),
      svg: block.svg,
    };
  }

  return {
    type: BLOCK_TYPES[block.type] ?? "text",
    title: block.titre ? normalizeRichText(block.titre) : undefined,
    content: normalizeRichText(block.contenu_latex),
  };
}

function normalizePartIntro(
  introduction: RawChapterPart["introduction"],
): string | undefined {
  if (!introduction) return undefined;
  if (typeof introduction === "string") return normalizeRichText(introduction);
  return normalizeRichText(introduction.contenu_latex);
}

function normalizeSubsection(section: RawSubsection): MathsRichSubsection {
  return {
    id: section.numero,
    title: normalizeRichText(section.titre) ?? section.titre,
    blocks: section.blocs.map(normalizeBlock),
  };
}

const source = rawContent as unknown as RawChapter;
const conventions = source.metadonnees.conventions ?? {};

export const MATHS_CALCUL_DIFF_INTEGRAL_CONTENT: MathsRichChapterContent = {
  introduction: [
    normalizeRichText(source.metadonnees.sous_titre),
    normalizeRichText(conventions.corps_de_base),
    normalizeRichText(conventions.notations_classes),
  ]
    .filter(Boolean)
    .join("\n\n"),
  sections: source.chapitres.map((chapter) => ({
    id: String(chapter.numero),
    title: normalizeRichText(chapter.titre) ?? chapter.titre,
    intro: normalizePartIntro(chapter.introduction),
    subsections: chapter.sections.map(normalizeSubsection),
  })),
};
