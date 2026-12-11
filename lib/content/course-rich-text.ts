import "server-only";

import katex from "katex";

/**
 * Rendu du texte des cours riches.
 *
 * Le JSON éditorial mélange trois syntaxes : le Markdown léger (`**gras**`,
 * `*italique*`, listes `-`), le LaTeX inline (`$...$`) et le LaTeX bloc
 * (`$$...$$`). Ce module les convertit en HTML sûr : le texte est échappé
 * avant d’être enrichi, et seules les balises produites ici (ou par KaTeX)
 * sont injectées.
 */

type MathSegment = {
  html: string;
  display: boolean;
};

function renderMath(expression: string, display: boolean) {
  try {
    return katex.renderToString(expression, {
      displayMode: display,
      throwOnError: false,
      strict: false,
      trust: false,
      output: "html",
    });
  } catch (error) {
    console.error("[medil] KaTeX render failed in rich course:", error);
    return `<code>${escapeHtml(expression)}</code>`;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const TOKEN_PREFIX = "\u0000medil-math-";

function tokenizeMath(input: string) {
  const segments: MathSegment[] = [];

  const push = (expressions: string, display: boolean) => {
    segments.push({ html: renderMath(expressions, display), display });
    return `${TOKEN_PREFIX}${segments.length - 1}\u0000`;
  };

  const withoutDisplay = input.replace(/\$\$([\s\S]+?)\$\$/g, (_, expression: string) =>
    push(expression, true),
  );

  const withoutMath = withoutDisplay.replace(/\$([^$]+?)\$/g, (_, expression: string) =>
    push(expression, false),
  );

  return { text: withoutMath, segments };
}

function applyInlineMarkdown(input: string) {
  return input
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, "$1<em>$2</em>");
}

type ListState = {
  ordered: boolean;
  items: string[];
};

function renderList(list: ListState) {
  const tag = list.ordered ? "ol" : "ul";
  const className = list.ordered ? "rich-list rich-list--ordered" : "rich-list";
  const items = list.items.map((item) => `<li>${item}</li>`).join("");
  return `<${tag} class="${className}">${items}</${tag}>`;
}

function renderLines(input: string) {
  const lines = input.split("\n");
  const blocks: string[] = [];
  let paragraph: string[] = [];
  let list: ListState | null = null;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    blocks.push(`<p>${paragraph.join("<br>")}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (!list || list.items.length === 0) return;
    blocks.push(renderList(list));
    list = null;
  };

  const startList = (ordered: boolean) => {
    if (list?.ordered === ordered) return;
    flushList();
    list = { ordered, items: [] };
  };

  const startItem = (ordered: boolean, html: string) => {
    flushParagraph();
    startList(ordered);
    list?.items.push(html);
  };

  const appendToList = (html: string) => {
    if (!list) return false;
    if (list.items.length === 0) {
      list.items.push(html);
    } else {
      list.items[list.items.length - 1] += html;
    }
    return true;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (/^\u0000medil-math-\d+\u0000$/.test(line)) {
      if (!appendToList(`<br>${line}`)) {
        flushParagraph();
        blocks.push(line);
      }
      continue;
    }

    const bullet = line.match(/^-\s+(.*)$/);
    if (bullet) {
      startItem(false, bullet[1]);
      continue;
    }

    const ordered = line.match(/^\d+\.\s+(.*)$/);
    if (ordered) {
      startItem(true, ordered[1]);
      continue;
    }

    if (appendToList(`<br>${line}`)) continue;

    paragraph.push(line);
  }

  flushParagraph();
  flushList();

  return blocks.join("");
}

function restoreMath(html: string, segments: MathSegment[]) {
  return html.replace(
    /\u0000medil-math-(\d+)\u0000/g,
    (_, index: string) => segments[Number(index)]?.html ?? "",
  );
}

/** Convertit un texte éditorial riche en HTML prêt pour `dangerouslySetInnerHTML`. */
export function renderCourseText(input: string | null | undefined): string {
  if (!input) return "";

  const { text, segments } = tokenizeMath(input.replace(/\r\n/g, "\n"));
  const escaped = escapeHtml(text);
  const markdown = applyInlineMarkdown(escaped);

  return restoreMath(renderLines(markdown), segments);
}

/** Variante inline, sans paragraphes ni listes (titres, étiquettes, légendes). */
export function renderCourseInline(input: string | null | undefined): string {
  if (!input) return "";

  const { text, segments } = tokenizeMath(input.replace(/\r\n/g, "\n"));
  const escaped = escapeHtml(text);
  const markdown = applyInlineMarkdown(escaped);

  return restoreMath(markdown.replace(/\n/g, "<br>"), segments);
}

/** Variante pour une formule brute sans délimiteurs (champ `latex` d’un item). */
export function renderCourseFormula(value: string | null | undefined): string {
  if (!value) return "";
  if (value.includes("$")) return renderCourseText(value);
  return renderMath(value.trim(), false);
}
