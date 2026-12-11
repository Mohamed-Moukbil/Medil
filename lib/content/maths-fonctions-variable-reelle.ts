import rawContent from "./maths-fonctions-variable-reelle.json";
import type {
  MathsRichBlock,
  MathsRichBlockType,
  MathsRichChapterContent,
  MathsRichSubsection,
} from "./maths-rich-types";

/**
 * Chapitre « Fonctions d’une variable réelle : limites, continuité,
 * dérivabilité, convexité ».
 *
 * Le JSON éditorial (`maths-fonctions-variable-reelle.json`, chapitres →
 * sections → blocs en LaTeX « prose » : `itemize`/`enumerate`, `\textbf`,
 * démonstrations et champs pédagogiques accolés aux énoncés, illustrations
 * imbriquées…) utilise un vocabulaire différent du format riche interne.
 * Ce module le normalise vers `MathsRichChapterContent`, comme pour le
 * chapitre « Nombres complexes » : `demonstration_latex` devient un bloc
 * `proof`, les champs `remarque_bertault` / `methode` / `corollaire_info` /
 * `contre_exemples_et_pieges` des blocs typés, l’illustration imbriquée un
 * bloc `illustration` rattaché à son bloc.
 */

type RawIllustration = {
  titre?: string;
  legende?: string;
  svg?: string;
};

type RawBlock = {
  type: string;
  numero?: string;
  titre?: string;
  enonce_latex?: string;
  demonstration_latex?: string;
  explication_pedagogique?: string;
  remarque_bertault?: string;
  methode?: string;
  corollaire_info?: string;
  contre_exemples_et_pieges?: string;
  illustration?: RawIllustration;
};

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawBlock[];
};

type RawChapterPart = {
  numero: string;
  titre: string;
  resume_bibmath?: string;
  sections: RawSubsection[];
};

type RawChapter = {
  chapitres: RawChapterPart[];
};

const BLOCK_TYPES: Record<string, MathsRichBlockType> = {
  definition: "definition",
  proposition: "proposition",
  theoreme: "theorem",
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

/** « Définition I.1.1 » → « I.1.1 » (le libellé est déjà porté par le type). */
function blockNumber(numero: string | undefined): string | undefined {
  if (!numero) return undefined;
  return numero.trim().split(/\s+/).at(-1);
}

type ExtraField = {
  key:
    | "explication_pedagogique"
    | "remarque_bertault"
    | "methode"
    | "corollaire_info"
    | "contre_exemples_et_pieges";
  type: MathsRichBlockType;
};

const EXTRA_FIELDS: ExtraField[] = [
  { key: "explication_pedagogique", type: "remark" },
  { key: "remarque_bertault", type: "remark" },
  { key: "methode", type: "method" },
  { key: "corollaire_info", type: "corollary" },
  { key: "contre_exemples_et_pieges", type: "warning" },
];

function normalizeBlock(block: RawBlock): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    {
      type: BLOCK_TYPES[block.type] ?? "text",
      number: blockNumber(block.numero),
      title: block.titre ? normalizeRichText(block.titre) : undefined,
      content: normalizeRichText(block.enonce_latex),
    },
  ];

  if (block.demonstration_latex) {
    blocks.push({
      type: "proof",
      target: block.numero,
      content: normalizeRichText(block.demonstration_latex),
    });
  }

  for (const { key, type } of EXTRA_FIELDS) {
    if (block[key]) {
      blocks.push({ type, content: normalizeRichText(block[key]) });
    }
  }

  if (block.illustration) {
    blocks.push({
      type: "illustration",
      title: normalizeRichText(block.illustration.titre),
      caption: normalizeRichText(block.illustration.legende),
      description: normalizeRichText(block.illustration.titre),
      svg: block.illustration.svg,
    });
  }

  return blocks;
}

function normalizeSubsection(section: RawSubsection): MathsRichSubsection {
  return {
    id: section.numero,
    title: normalizeRichText(section.titre) ?? section.titre,
    blocks: section.blocs.flatMap(normalizeBlock),
  };
}

const source = rawContent as unknown as RawChapter;

export const MATHS_FONCTIONS_VARIABLE_REELLE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: source.chapitres.map((chapter) => ({
    id: chapter.numero,
    title: normalizeRichText(chapter.titre) ?? chapter.titre,
    intro: normalizeRichText(chapter.resume_bibmath),
    subsections: chapter.sections.map(normalizeSubsection),
  })),
};
