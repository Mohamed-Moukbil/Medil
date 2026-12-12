import rawContent from "./maths-probabilites.json";
import { normalizeRichText } from "./maths-editorial-normalize";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Probabilités ».
 *
 * Contrairement aux chapitres précédents, le JSON éditorial ne contient
 * pas de blocs structurés : chaque page est un fragment LaTeX complet
 * (`content_latex`) avec `\section*`/`\subsection*` et des environnements
 * `definition`, `theoreme`, `proof`, `exercice`, `solution`…
 * Cet adaptateur découpe le LaTeX en blocs typés (les environnements
 * deviennent des blocs, le texte entre environnements devient des blocs
 * `text`, les paires exercice/solution sont fusionnées), convertit les
 * `tabular` en lignes de texte, puis normalise le tout via
 * `maths-editorial-normalize.ts`. La structure (chapitres/sous-parties)
 * vient de `section_bibmath`, déjà en français propre.
 */

type RawPage = {
  page: number;
  section_bibmath?: string;
  title?: string;
  content_latex?: string;
};

type RawChapter = {
  pages: RawPage[];
};

const ROMAN_ORDER = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

const ENV_TYPE: Record<string, MathsRichBlock["type"]> = {
  definition: "definition",
  theoreme: "theorem",
  proposition: "proposition",
  corollaire: "corollary",
  lemme: "proposition",
  proof: "proof",
  remarque: "remark",
  methode: "method",
  notation: "remark",
  exemple: "example",
  exercice: "exercise",
};

/** `tabular` LaTeX → lignes « - cellule · cellule · cellule ». */
function convertTabulars(value: string): string {
  return value.replace(
    /\\begin\{tabular\}\{[^{}]*\}([\s\S]*?)\\end\{tabular\}/g,
    (_match, body: string) => {
      const rows = body
        .replace(/\\hline/g, "")
        .split(/\\\\/)
        .map((row) => row.trim())
        .filter(Boolean)
        .map((row) => `- ${row.split("&").map((cell) => cell.trim()).join(" · ")}`);
      return `\n${rows.join("\n")}\n`;
    },
  );
}

type Token =
  | { kind: "text"; body: string }
  | { kind: "env"; env: string; title?: string; body: string };

function tokenizeLatex(raw: string): Token[] {
  const withoutHeadings = convertTabulars(raw).replace(
    /\\(?:section|subsection)\*?\{[^{}]*\}/g,
    "",
  );
  const envRegex =
    /\\begin\{(definition|theoreme|proposition|corollaire|lemme|proof|remarque|methode|exemple|exercice|solution|notation)\}(?:\[([^\]]*)\])?([\s\S]*?)\\end\{\1\}/g;

  const tokens: Token[] = [];
  let cursor = 0;
  for (const match of withoutHeadings.matchAll(envRegex)) {
    const index = match.index ?? 0;
    if (index > cursor) {
      tokens.push({ kind: "text", body: withoutHeadings.slice(cursor, index) });
    }
    tokens.push({
      kind: "env",
      env: match[1],
      title: match[2]?.trim() || undefined,
      body: match[3],
    });
    cursor = index + match[0].length;
  }
  if (cursor < withoutHeadings.length) {
    tokens.push({ kind: "text", body: withoutHeadings.slice(cursor) });
  }
  return tokens;
}

function textBlock(body: string): MathsRichBlock | null {
  const content = normalizeRichText(body);
  if (!content || !/[\p{L}\p{N}]/u.test(content)) return null;
  return { type: "text", content };
}

function pageBlocks(raw: string | undefined): MathsRichBlock[] {
  if (!raw) return [];
  const tokens = tokenizeLatex(raw);
  const blocks: MathsRichBlock[] = [];

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token.kind === "text") {
      const block = textBlock(token.body);
      if (block) blocks.push(block);
      continue;
    }

    const next = tokens[i + 1];
    const pairedSolution =
      next?.kind === "env" && next.env === "solution" ? next.body : undefined;
    if (pairedSolution !== undefined) i += 1;

    if (token.env === "exercice") {
      blocks.push({
        type: "exercise",
        label: "Exercice",
        title: token.title ? normalizeRichText(token.title) : undefined,
        statement: normalizeRichText(token.body),
        solution: normalizeRichText(pairedSolution),
      });
    } else if (token.env === "exemple") {
      blocks.push({
        type: "example",
        title: token.title ? normalizeRichText(token.title) : undefined,
        statement: normalizeRichText(token.body),
        solution: normalizeRichText(pairedSolution),
      });
    } else if (token.env === "solution") {
      const block = textBlock(token.body);
      if (block) blocks.push(block);
    } else {
      blocks.push({
        type: ENV_TYPE[token.env] ?? "text",
        title: token.title ? normalizeRichText(token.title) : undefined,
        target:
          token.env === "proof" && token.title
            ? normalizeRichText(token.title)
            : undefined,
        content: normalizeRichText(token.body),
      });
    }
  }

  return blocks;
}

/** « I. Espaces probabilisés finis — 1. Univers… » → { roman, chapterTitle, subId, subTitle } */
function parseBibmath(page: RawPage): {
  roman: string;
  chapterTitle: string;
  subId: string;
  subTitle: string;
} {
  const bibmath = page.section_bibmath ?? "";
  const [chapterPart = "", subPart] = bibmath.split(" — ");
  const roman = chapterPart.split(".")[0].trim() || "I";
  const chapterTitle = chapterPart.replace(/^[IVX]+\.\s*/, "").trim() || chapterPart;
  const subMatch = subPart?.match(/^(\d+)\.\s*(.*)$/);
  return {
    roman,
    chapterTitle,
    subId: subMatch ? `${roman}.${subMatch[1]}` : `${roman}.1`,
    subTitle: subMatch?.[2]?.trim() || page.title || subPart || chapterTitle,
  };
}

const source = rawContent as unknown as RawChapter;

const byChapter = new Map<
  string,
  { title: string; subsections: MathsRichChapterContent["sections"][number]["subsections"] }
>();
for (const page of source.pages) {
  const { roman, chapterTitle, subId, subTitle } = parseBibmath(page);
  const entry = byChapter.get(roman) ?? { title: chapterTitle, subsections: [] };
  entry.subsections.push({
    id: subId,
    title: normalizeRichText(subTitle) ?? subTitle,
    blocks: pageBlocks(page.content_latex),
  });
  byChapter.set(roman, entry);
}

export const MATHS_PROBABILITES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections: ROMAN_ORDER.filter((roman) => byChapter.has(roman)).map((roman) => {
    const entry = byChapter.get(roman)!;
    return {
      id: roman,
      title: normalizeRichText(entry.title) ?? entry.title,
      subsections: entry.subsections,
    };
  }),
};
