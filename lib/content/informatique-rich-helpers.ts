import {
  animationBlock,
  illustrationBlock,
  norm,
  normTitle,
} from "./physique-mpsi-rich-helpers";
import { stripNumbering } from "./physique-rich-helpers";
import type { MathsRichBlock } from "./maths-rich-types";

/**
 * Aides partagées des adaptateurs d’informatique (tronc commun MPSI/PCSI
 * et programme MP2I).
 *
 * Les JSON éditoriaux d’informatique mêlent prose LaTeX et code Python,
 * C ou OCaml verbatim : la prose passe par `normInfo` (même normalisation
 * que la physique, backticks retirés), tandis que le code est conservé tel
 * quel dans des blocs `code` rendus échappés — jamais interprétés comme du
 * Markdown (les `**`, `$` et indentations du code restent intacts).
 */

export { animationBlock, illustrationBlock, norm, normTitle };

/**
 * Exercice corrigé d’informatique : énoncé et correction passent par
 * `normInfo` (backticks retirés, déréférences C et puissances Python
 * neutralisées, notations `O(…)` enveloppées), jamais par le Markdown brut.
 */
export function exerciseBlock(
  title: string | undefined,
  statement: string | undefined,
  solution: string | undefined,
  label = "Exercice",
): MathsRichBlock {
  return {
    type: "exercise",
    label,
    title: title ? normInfo(stripNumbering(title)) : undefined,
    statement: normInfo(statement),
    solution: normInfo(solution),
  };
}

/**
 * Enveloppe en `$…$` les notations mathématiques nues des sources info
 * (complexités `O(…)`, `Theta(…)`, `log_2(…)`, puissances `n^2`, `2^k`…),
 * uniquement hors des segments déjà délimités.
 */
function wrapBareMath(segment: string): string {
  return segment.replace(
    /\b(?:O|Theta|Omega|Θ)\((?:[^()]|\([^()]*\))*\)|\blog_2\((?:[^()]|\([^()]*\))*\)|\b[A-Za-z]\^\d+\b|\b\d+\^[A-Za-z]\b|\b\d+\^-?\d+\b/g,
    (match) => {
      const inner = match
        .replace(/\bTheta\b/g, "\\Theta")
        .replace(/\bOmega\b/g, "\\Omega")
        .replace(/Θ/g, "\\Theta")
        .replace(/\blog2\b/g, "\\log_2")
        .replace(/\blog_2\b/g, "\\log_2")
        .replace(/\blog\b/g, "\\log");
      return `$${inner}$`;
    },
  );
}

function wrapBareMathOutsideSegments(value: string): string {
  const segments = value.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
  return segments
    .map((segment, index) => (index % 2 === 1 ? segment : wrapBareMath(segment)))
    .join("");
}

/**
 * Déréférence C en prose (`Node **head`, `**pp`, `(int **)`) : `**` y est
 * l’opérateur, pas du gras Markdown. On le rend en astérisques
 * typographiques (U+2217), invisibles pour le rendu Markdown. Le gras
 * légitime (`**texte**`) n’est pas concerné : sa fermeture suit
 * immédiatement le mot, sans l’espace ni le mot-clé des formes C ci-dessous.
 */
function derefStarsToTypographic(value: string): string {
  return value
    // `Node **head`, `(int **)`, `` `Noeud **` `` : `**` précédé d’un
    // identifiant et d’une espace, suivi d’une espace, d’une parenthèse
    // fermante ou d’un backtick fermant.
    .replace(/([A-Za-z_]\w* )(\*\*)(?=[\s)`])/g, "$1∗∗")
    // `**pp =`, `**head à`, `` `int **dp`. ``, `int **pp` si… : `**` suivi
    // d’un identifiant puis d’un signe ou d’un mot-outil — sauf si une
    // fermeture de gras `**` suit dans la même ligne (alors c’est un vrai
    // `**gras**`).
    // (Pas de `\b` autour des mots-outils : `\b`/`\w` sont ASCII en JS et
    // « à » n’y est pas un caractère de mot — séparateur explicite requis.)
    .replace(
      /(\s|^|=|\()(\*\*)(?=[A-Za-z_]\w*`?\s*(?:\+=|=|;|,|:|\)|\.|\*(?=\s)|(?:à|pour|permet|si|Si)(?=[\s.,;:)]|$)))/g,
      (match, prefix: string, _stars: string, offset: number, whole: string) => {
        const after = whole.slice(offset + match.length, offset + match.length + 80);
        return /^(?:[^*\n]|\*(?!\*))*\*\*/.test(after) ? match : `${prefix}∗∗`;
      },
    );
}

/** Prose des cours d’informatique : normalisation riche sans backticks résiduels. */
export function normInfo(value: string | undefined | null): string | undefined {
  if (typeof value !== "string") return undefined;
  value = derefStarsToTypographic(value);
  // Puissances Python en prose (`2**-53`, `x**2`) : `**` y est un opérateur,
  // pas du gras Markdown — on le convertit en exposant `^` avant normalisation
  // (le gras légitime, précédé d’un espace ou suivi d’une ponctuation, est intact).
  const powered = value.replace(/([A-Za-z0-9_)\]])\*\*(?=[-\dA-Za-z_(])/g, "$1^");
  const normalized = norm(powered);
  if (!normalized) return normalized;
  return wrapBareMathOutsideSegments(normalized).replace(/`/g, "");
}

/**
 * Légende propre d’une trace d’animation : seuls les champs descriptifs
 * textuels des trames sont repris (jamais les nombres ou objets imbriqués,
 * qui donnaient des légendes illisibles de type JSON).
 */
export function frameCaption(frames: unknown[] | undefined): string | undefined {
  const preferredKeys = [
    "action",
    "statut",
    "description",
    "label",
    "texte",
    "resultat",
    "message",
    "note",
    "decision",
    "event",
    "phase",
    "etat",
  ];
  const parts: string[] = [];
  for (const frame of frames ?? []) {
    if (!frame || typeof frame !== "object") continue;
    const record = frame as Record<string, unknown>;
    const preferred = preferredKeys
      .map((key) => record[key])
      .filter((entry): entry is string => typeof entry === "string" && entry.trim() !== "");
    const texts = preferred.length
      ? preferred
      : Object.values(record).filter(
          (entry): entry is string => typeof entry === "string" && entry.length > 12,
        );
    for (const text of texts) {
      if (parts[parts.length - 1] !== text) parts.push(text);
    }
  }
  if (!parts.length) return undefined;
  const caption = parts.join(" · ");
  return caption.length > 400 ? `${caption.slice(0, 400)}…` : caption;
}

/** Retire « 1. » / « 1.1. » / « 1.1 » en tête de titre. */
export function stripTitleNumber(title: string): string {
  return title.replace(/^\d+(?:\.\d+)*\.?\s+/, "").trim() || title;
}

/** Bloc de code verbatim (langage par défaut : python), ou `null` si vide. */
export function codeBlock(
  title: string | undefined,
  code: string | undefined,
  language?: string | null,
): MathsRichBlock | null {
  if (!code?.trim()) return null;
  return {
    type: "code",
    // Titre en prose d’informatique (backticks et déréférences C neutralisés).
    title: normInfo(title),
    language: language === null ? undefined : (language ?? "python"),
    code: code.replace(/\s+$/, ""),
  };
}

function humanizeKey(key: string): string {
  const words = key.replace(/_/g, " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : key;
}

function valueText(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value
      .map((item) =>
        typeof item === "string" ? `- ${item}` : valueText(item),
      )
      .filter(Boolean)
      .join("\n");
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .map(([key, entry]) => `**${humanizeKey(key)}.** ${valueText(entry)}`)
      .filter((line) => line.trim() !== `**${humanizeKey("")}.**`)
      .join("\n\n");
  }
  return "";
}

/** Aplatit un dictionnaire éditorial en paragraphes Markdown labellisés. */
export function labelledDictText(record: Record<string, unknown>): string {
  return Object.entries(record)
    .map(([key, value]) => {
      const text = valueText(value);
      return text ? `**${humanizeKey(key)}.** ${text}` : "";
    })
    .filter(Boolean)
    .join("\n\n");
}

export function bullets(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

export function stringList(value: unknown): string[] {
  if (typeof value === "string" && value.trim()) return [value];
  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string => typeof item === "string" && item.trim() !== "",
    );
  }
  return [];
}
