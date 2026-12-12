import type {
  MathsRichBlock,
  MathsRichBlockType,
} from "./maths-rich-types";

/**
 * Normalisation partagée des JSON éditoriaux de maths (chapitres 8 à 12).
 *
 * Les JSON rédigés hors de Medil utilisent un vocabulaire de blocs
 * (`type`/`titre`/`contenu_latex`, démonstrations dans un champ séparé,
 * illustrations intégrées…) différent du format riche interne
 * (`MathsRichChapterContent`). Les adaptateurs de chaque chapitre
 * (`maths-structures-algebriques.ts`, etc.) décrivent la forme propre à
 * leur JSON et délèguent la conversion des blocs à ce module, qui applique
 * la même normalisation que les chapitres 1 à 7 : LaTeX « prose » vers le
 * dialecte lu par `renderCourseText` (listes `-` / `1.`, `**gras**`,
 * `*italique*`), `demonstration*` renvoyée vers un bloc `proof`,
 * illustrations rattachées à leur bloc ou à leur sous-partie.
 */

export type RawEditorialIllustration = {
  id?: string;
  titre?: string;
  legende?: string;
  legende_latex?: string;
  svg?: string;
};

export type RawEditorialBlock = {
  type: string;
  numero?: string | number;
  titre?: string;
  contenu_latex?: string;
  contenu?: string;
  demonstration_latex?: string;
  demonstration?: string;
  solution_latex?: string;
  legende?: string;
  legende_latex?: string;
  svg?: string;
  illustration?: RawEditorialIllustration;
  commentaire_bertault?: string;
  remarque?: string;
  exemple?: string;
};

const BLOCK_TYPES: Record<string, MathsRichBlockType> = {
  definition: "definition",
  proposition: "proposition",
  lemme: "proposition",
  theoreme: "theorem",
  corollaire: "corollary",
  demonstration: "proof",
  methode: "method",
  en_pratique: "method",
  attention: "warning",
  remarque: "remark",
  exemple: "example",
  contre_exemple: "counterexample",
  illustration: "illustration",
};

const BLOCK_LABELS: Record<string, string> = {
  definition: "Définition",
  proposition: "Proposition",
  lemme: "Lemme",
  theoreme: "Théorème",
  corollaire: "Corollaire",
  methode: "Méthode",
  en_pratique: "Méthode",
  attention: "Attention",
  remarque: "Remarque",
  exemple: "Exemple",
  contre_exemple: "Contre-exemple",
};

const EXERCISE_LABELS: Record<string, string> = {
  exercice_corrige: "Exercice corrigé",
  exercice_type: "Exercice type",
  exercice_classique: "Exercice classique",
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
 * Convertit le LaTeX « prose » des JSON éditoriaux vers le dialecte lu par
 * `renderCourseText` (listes `-` / `1.`, `**gras**`, `*italique*`). Les
 * segments mathématiques `$…$` / `$$…$$` sont protégés pendant la conversion,
 * puis restitués tels quels.
 */
export function normalizeRichText(value: string | undefined): string | undefined {
  if (!value) return undefined;

  // Artefacts d'échappement JSON des fichiers éditoriaux : `\varphi` et
  // `\alpha` y apparaissent parfois sous la forme `\u000barphi` / `\u0007lpha`
  // (caractères de contrôle), que KaTeX ne sait pas rendre.
  const repaired = value
    .replace(/\u000barphi/g, "\\varphi")
    .replace(/\u0007lpha/g, "\\alpha");

  // `\begin{align*}…\end{align*}` nu devient un bloc `aligned` KaTeX.
  const aligned = repaired.replace(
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

export function normalizeIllustrationBlock(
  illustration: RawEditorialIllustration,
): MathsRichBlock {
  return {
    type: "illustration",
    title: illustration.titre ? normalizeRichText(illustration.titre) : undefined,
    caption: normalizeRichText(illustration.legende_latex ?? illustration.legende),
    description: illustration.titre ? normalizeRichText(illustration.titre) : undefined,
    svg: illustration.svg,
  };
}

/** Normalise un bloc éditorial, plus les blocs annexes qu'il embarque. */
export function normalizeEditorialBlock(block: RawEditorialBlock): MathsRichBlock[] {
  if (block.type === "illustration") {
    return [normalizeIllustrationBlock(block)];
  }

  const rawContent = block.contenu_latex ?? block.contenu;

  const exerciseLabel = EXERCISE_LABELS[block.type];
  if (exerciseLabel) {
    return [
      {
        type: "exercise",
        label: exerciseLabel,
        number: block.numero,
        title: block.titre ? normalizeRichText(block.titre) : undefined,
        statement: normalizeRichText(rawContent),
        solution: normalizeRichText(block.solution_latex),
      },
    ];
  }

  const main: MathsRichBlock = {
    type: BLOCK_TYPES[block.type] ?? "text",
    number: block.numero,
    title: block.titre ? normalizeRichText(block.titre) : undefined,
    content: normalizeRichText(rawContent),
  };

  const blocks: MathsRichBlock[] = [main];

  const demonstration = block.demonstration_latex ?? block.demonstration;
  if (demonstration) {
    const label = BLOCK_LABELS[block.type] ?? "Résultat";
    blocks.push({
      type: "proof",
      target: block.numero !== undefined ? `${label} ${block.numero}` : label,
      content: normalizeRichText(demonstration),
    });
  }

  if (block.commentaire_bertault) {
    blocks.push({
      type: "remark",
      title: "Commentaire (Bertault)",
      content: normalizeRichText(block.commentaire_bertault),
    });
  }

  if (block.remarque) {
    blocks.push({
      type: "remark",
      content: normalizeRichText(block.remarque),
    });
  }

  if (block.exemple) {
    blocks.push({
      type: "example",
      content: normalizeRichText(block.exemple),
    });
  }

  if (block.illustration) {
    blocks.push(normalizeIllustrationBlock(block.illustration));
  }

  return blocks;
}

export function normalizeEditorialBlocks(
  blocks: RawEditorialBlock[],
): MathsRichBlock[] {
  return blocks.flatMap(normalizeEditorialBlock);
}
