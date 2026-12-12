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
  title?: string;
  legende?: string;
  legende_latex?: string;
  caption?: string;
  svg?: string;
};

export type RawEditorialBlock = {
  type: string;
  numero?: string | number;
  titre?: string;
  title?: string;
  contenu_latex?: string;
  contenu?: string;
  enonce_latex?: string;
  enonce?: string;
  demonstration_latex?: string;
  demonstration?: string;
  solution_latex?: string;
  solution?: string;
  legende?: string;
  legende_latex?: string;
  svg?: string;
  illustration?: RawEditorialIllustration;
  commentaire_bertault?: string;
  remarque_bertault?: string;
  piege_classique_troesch?: string;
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
  point_methode: "method",
  synthese: "method",
  piege_classique: "warning",
  attention: "warning",
  remarque: "remark",
  remarque_bertault: "remark",
  notation: "remark",
  exemple: "example",
  contre_exemple: "counterexample",
  illustration: "illustration",
  introduction_pedagogique: "text",
  introduction_bibmath: "text",
};

/** Préfixes des longs libellés de type (« Théorème (… ) », dénombrement) → type riche. */
const BLOCK_TYPE_PREFIXES: [string, MathsRichBlockType][] = [
  ["Théorème", "theorem"],
  ["Proposition", "proposition"],
  ["Corollaire", "corollary"],
  ["Lemme", "proposition"],
  ["Définition", "definition"],
];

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

const ACUTE: Record<string, string> = { a: "á", e: "é", i: "í", o: "ó", u: "ú", y: "ý", A: "Á", E: "É", I: "Í", O: "Ó", U: "Ú" };
const GRAVE: Record<string, string> = { a: "à", e: "è", i: "ì", o: "ò", u: "ù", A: "À", E: "È", I: "Ì", O: "Ò", U: "Ù" };
const CIRCUMFLEX: Record<string, string> = { a: "â", e: "ê", i: "î", o: "ô", u: "û", A: "Â", E: "Ê", I: "Î", O: "Ô", U: "Û" };
const DIAERESIS: Record<string, string> = { a: "ä", e: "ë", i: "ï", o: "ö", u: "ü", y: "ÿ", A: "Ä", E: "Ë", I: "Ï", O: "Ö", U: "Ü" };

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

  // Accents LaTeX en prose (`\'e`, `\`a`, `\^o`, `\"i`, `\c{c}`, `\oe`…) →
  // Unicode. Les segments mathématiques sont déjà protégés : leurs accents
  // restent tels quels pour KaTeX.
  text = text
    .replace(/\\'([A-Za-z])/g, (_, c: string) => ACUTE[c] ?? c)
    .replace(/\\`([A-Za-z])/g, (_, c: string) => GRAVE[c] ?? c)
    .replace(/\\\^([A-Za-z])/g, (_, c: string) => CIRCUMFLEX[c] ?? c)
    .replace(/\\"([A-Za-z])/g, (_, c: string) => DIAERESIS[c] ?? c)
    .replace(/\\c\{([cC])\}/g, (_, c: string) => (c === "c" ? "ç" : "Ç"))
    .replace(/\\oe(?![A-Za-z])/g, "œ")
    .replace(/\\OE(?![A-Za-z])/g, "Œ")
    .replace(/\\ae(?![A-Za-z])/g, "æ")
    .replace(/\\AE(?![A-Za-z])/g, "Æ");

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
  const titre = illustration.titre ?? illustration.title;
  return {
    type: "illustration",
    title: titre ? normalizeRichText(titre) : undefined,
    caption: normalizeRichText(
      illustration.legende_latex ?? illustration.legende ?? illustration.caption,
    ),
    description: titre ? normalizeRichText(titre) : undefined,
    svg: illustration.svg,
  };
}

/** Type riche d'un bloc, y compris pour les longs libellés (« Théorème (… ) »). */
function editorialBlockType(type: string | undefined): MathsRichBlockType {
  if (!type) return "text";
  const direct = BLOCK_TYPES[type];
  if (direct) return direct;
  for (const [prefix, mapped] of BLOCK_TYPE_PREFIXES) {
    if (type.startsWith(prefix)) return mapped;
  }
  return "text";
}

/** Titre dérivé d'un long libellé de type (« Théorème (Bien-fondé…) » → « Bien-fondé… »). */
function editorialBlockTitle(block: RawEditorialBlock): string | undefined {
  const titre = block.titre ?? block.title;
  if (titre) return normalizeRichText(titre);
  if (!block.type) return undefined;
  const open = block.type.indexOf("(");
  const close = block.type.lastIndexOf(")");
  if (open !== -1 && close > open) {
    return normalizeRichText(block.type.slice(open + 1, close));
  }
  return undefined;
}

/** Normalise un bloc éditorial, plus les blocs annexes qu'il embarque. */
export function normalizeEditorialBlock(block: RawEditorialBlock): MathsRichBlock[] {
  if (block.type === "illustration") {
    return [normalizeIllustrationBlock(block)];
  }

  const rawContent =
    block.contenu_latex ?? block.contenu ?? block.enonce_latex ?? block.enonce;
  const rawSolution = block.solution_latex ?? block.solution;
  const rawTitle = block.titre ?? block.title;

  const exerciseLabel = EXERCISE_LABELS[block.type];
  if (exerciseLabel) {
    return [
      {
        type: "exercise",
        label: exerciseLabel,
        number: block.numero,
        title: rawTitle ? normalizeRichText(rawTitle) : undefined,
        statement: normalizeRichText(rawContent),
        solution: normalizeRichText(rawSolution),
      },
    ];
  }

  // « Exemple » structuré en énoncé/solution (dénombrement).
  if (block.type === "exemple" && (block.enonce || block.enonce_latex)) {
    return [
      {
        type: "example",
        number: block.numero,
        title: rawTitle ? normalizeRichText(rawTitle) : undefined,
        statement: normalizeRichText(rawContent),
        solution: normalizeRichText(rawSolution),
      },
    ];
  }

  // Introduction pédagogique : les blocs `text` n'affichent pas de titre,
  // on le préfixe donc en gras dans le contenu.
  if (block.type === "introduction_pedagogique" || block.type === "introduction_bibmath") {
    const body = normalizeRichText(rawContent) ?? "";
    return [
      {
        type: "text",
        content: rawTitle ? `**${normalizeRichText(rawTitle)}**\n\n${body}` : body,
      },
    ];
  }

  const title = editorialBlockTitle(block);
  const main: MathsRichBlock = {
    type: editorialBlockType(block.type),
    number: block.numero,
    title,
    content: normalizeRichText(rawContent),
  };

  const blocks: MathsRichBlock[] = [main];

  const demonstration = block.demonstration_latex ?? block.demonstration;
  if (demonstration) {
    const label =
      BLOCK_LABELS[block.type] ??
      BLOCK_TYPE_PREFIXES.find(([prefix]) => block.type?.startsWith(prefix))?.[0] ??
      "Résultat";
    blocks.push({
      type: "proof",
      target:
        block.numero !== undefined
          ? `${label} ${block.numero}`
          : title && !rawTitle
            ? title
            : label,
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

  if (block.remarque_bertault) {
    blocks.push({
      type: "remark",
      title: "Remarque (Bertault)",
      content: normalizeRichText(block.remarque_bertault),
    });
  }

  if (block.piege_classique_troesch) {
    blocks.push({
      type: "warning",
      title: "Piège classique (Troesch)",
      content: normalizeRichText(block.piege_classique_troesch),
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
