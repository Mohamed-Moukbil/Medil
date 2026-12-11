import rawContent from "./maths-nombres-complexes.json";
import type {
  MathsRichBlock,
  MathsRichBlockType,
  MathsRichChapterContent,
  MathsRichSubsection,
} from "./maths-rich-types";

/**
 * Chapitre « Nombres complexes ».
 *
 * Le JSON éditorial (`maths-nombres-complexes.json`, chapitres → sections →
 * blocs en LaTeX « prose » : `itemize`/`enumerate`, `\textbf`, démonstrations
 * accolées aux propositions…) utilise un vocabulaire différent du format
 * riche interne. Ce module le normalise une fois pour toutes vers
 * `MathsRichChapterContent`, comme pour le chapitre « Compléments de calcul
 * algébrique et de trigonométrie » : conversion du texte en listes et gras
 * Markdown léger, `demonstration_latex` renvoyé vers un bloc `proof`,
 * illustrations rattachées à leur sous-partie, formulaire en dernière partie.
 */

type RawBlock = {
  type: string;
  numero?: string | number;
  titre?: string;
  contenu_latex?: string;
  demonstration_latex?: string;
  solution_latex?: string;
};

type RawIllustration = {
  id: string;
  titre?: string;
  legende_latex?: string;
  svg?: string;
};

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawBlock[];
  illustrations?: RawIllustration[];
};

type RawChapterPart = {
  numero: number;
  titre: string;
  introduction?: string;
  sections: RawSubsection[];
};

type RawChapter = {
  metadata: {
    sous_titre?: string;
  };
  chapitres: RawChapterPart[];
  formulaire_synthese_latex?: string;
};

const BLOCK_TYPES: Record<string, MathsRichBlockType> = {
  definition: "definition",
  proposition: "proposition",
  theoreme: "theorem",
  corollaire: "corollary",
  methode: "method",
  attention: "warning",
  remarque: "remark",
  exemple: "example",
  exercice_application: "exercise",
};

const BLOCK_LABELS: Record<string, string> = {
  definition: "Définition",
  proposition: "Proposition",
  theoreme: "Théorème",
  corollaire: "Corollaire",
  methode: "Méthode",
  attention: "Attention",
  remarque: "Remarque",
  exemple: "Exemple",
  exercice_application: "Exercice",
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

function normalizeBlock(block: RawBlock): MathsRichBlock[] {
  if (block.type === "exemple") {
    return [
      {
        type: "example",
        number: block.numero,
        title: block.titre,
        statement: normalizeRichText(block.contenu_latex),
        solution: normalizeRichText(block.solution_latex),
      },
    ];
  }

  if (block.type === "exercice_application") {
    return [
      {
        type: "exercise",
        label: "Exercice",
        number: block.numero,
        title: block.titre,
        statement: normalizeRichText(block.contenu_latex),
        solution: normalizeRichText(block.solution_latex),
      },
    ];
  }

  const main: MathsRichBlock = {
    type: BLOCK_TYPES[block.type] ?? "text",
    number: block.numero,
    title: block.titre ? normalizeRichText(block.titre) : undefined,
    content: normalizeRichText(block.contenu_latex),
  };

  if (!block.demonstration_latex) return [main];

  const label = BLOCK_LABELS[block.type] ?? "Résultat";
  const proof: MathsRichBlock = {
    type: "proof",
    target: block.numero !== undefined ? `${label} ${block.numero}` : label,
    content: normalizeRichText(block.demonstration_latex),
  };

  return [main, proof];
}

function normalizeIllustration(illustration: RawIllustration): MathsRichBlock {
  return {
    type: "illustration",
    title: illustration.titre ? normalizeRichText(illustration.titre) : undefined,
    caption: normalizeRichText(illustration.legende_latex),
    description: illustration.titre ? normalizeRichText(illustration.titre) : undefined,
    svg: illustration.svg,
  };
}

function normalizeSubsection(section: RawSubsection): MathsRichSubsection {
  return {
    id: section.numero,
    title: normalizeRichText(section.titre) ?? section.titre,
    blocks: [
      ...section.blocs.flatMap(normalizeBlock),
      ...(section.illustrations ?? []).map(normalizeIllustration),
    ],
  };
}

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.chapitres.map((chapter) => ({
  id: String(chapter.numero),
  title: normalizeRichText(chapter.titre) ?? chapter.titre,
  intro: normalizeRichText(chapter.introduction),
  subsections: chapter.sections.map(normalizeSubsection),
}));

if (source.formulaire_synthese_latex) {
  sections.push({
    id: String(source.chapitres.length + 1),
    title: "Formulaire récapitulatif",
    subsections: [
      {
        id: `${source.chapitres.length + 1}.1`,
        title: "Formulaire récapitulatif — Nombres complexes",
        blocks: [
          {
            type: "method",
            title: "Formulaire récapitulatif",
            content: normalizeRichText(source.formulaire_synthese_latex),
          },
        ],
      },
    ],
  });
}

export const MATHS_NOMBRES_COMPLEXES_CONTENT: MathsRichChapterContent = {
  introduction: normalizeRichText(source.metadata.sous_titre) ?? "",
  sections,
};
