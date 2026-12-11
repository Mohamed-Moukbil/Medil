import rawContent from "./maths-arithmetique-z.json";
import type {
  MathsRichBlock,
  MathsRichBlockType,
  MathsRichChapterContent,
  MathsRichSection,
  MathsRichSubsection,
} from "./maths-rich-types";

/**
 * Chapitre « Arithmétique dans l’ensemble des entiers relatifs ».
 *
 * Le JSON éditorial (`maths-arithmetique-z.json`, chapitres → sections →
 * blocs `type`/`titre`/`contenu` en Markdown léger et LaTeX `$…$`,
 * illustrations intégrées aux blocs…) utilise un vocabulaire différent du
 * format riche interne. Ce module le normalise vers
 * `MathsRichChapterContent`, comme pour les chapitres précédents ; la fiche
 * de synthèse méthodologique est ajoutée en dernière partie.
 */

type RawBlock = {
  type: string;
  titre?: string;
  contenu?: string;
  legende?: string;
  svg?: string;
};

type RawSubsection = {
  numero: string;
  titre: string;
  blocs: RawBlock[];
};

type RawChapterPart = {
  numero: string;
  titre: string;
  sections: RawSubsection[];
};

type RawChapter = {
  avant_propos_pedagogique?: string;
  chapitres: RawChapterPart[];
  synthese_methodologique_concours?: {
    titre?: string;
    regles_dor?: { objectif: string; reflexe: string }[];
  };
};

const BLOCK_TYPES: Record<string, MathsRichBlockType> = {
  definition: "definition",
  proposition: "proposition",
  lemme: "proposition",
  theoreme: "theorem",
  corollaire: "corollary",
  demonstration: "proof",
  methode: "method",
  remarque: "remark",
  exemple: "example",
  exercice_classique: "exercise",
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
    return {
      type: "illustration",
      title: normalizeRichText(block.titre),
      caption: normalizeRichText(block.legende),
      description: normalizeRichText(block.titre),
      svg: block.svg,
    };
  }

  const content = normalizeRichText(block.contenu);
  return {
    type: BLOCK_TYPES[block.type] ?? "text",
    label: block.type === "exercice_classique" ? "Exercice classique" : undefined,
    title: block.titre ? normalizeRichText(block.titre) : undefined,
    ...(block.type === "exercice_classique" ? { statement: content } : { content }),
  };
}

function normalizeSubsection(section: RawSubsection): MathsRichSubsection {
  return {
    id: section.numero,
    title: normalizeRichText(section.titre) ?? section.titre,
    blocks: section.blocs.map(normalizeBlock),
  };
}

const source = rawContent as unknown as RawChapter;

const sections: MathsRichSection[] = source.chapitres.map((chapter) => ({
  id: chapter.numero,
  title: normalizeRichText(chapter.titre) ?? chapter.titre,
  subsections: chapter.sections.map(normalizeSubsection),
}));

const synthese = source.synthese_methodologique_concours;
if (synthese?.regles_dor?.length) {
  const content = synthese.regles_dor
    .map((regle) => `- **${regle.objectif}** : ${regle.reflexe}`)
    .join("\n");

  sections.push({
    id: String(sections.length + 1),
    title: "Formulaire récapitulatif",
    subsections: [
      {
        id: `${sections.length + 1}.1`,
        title: "Formulaire récapitulatif — Arithmétique dans ℤ",
        blocks: [
          {
            type: "method",
            title: synthese.titre ? normalizeRichText(synthese.titre) : undefined,
            content: normalizeRichText(content),
          },
        ],
      },
    ],
  });
}

export const MATHS_ARITHMETIQUE_Z_CONTENT: MathsRichChapterContent = {
  introduction: normalizeRichText(source.avant_propos_pedagogique) ?? "",
  sections,
};
