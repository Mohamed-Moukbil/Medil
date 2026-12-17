import {
  animationBlock,
  exerciseBlock,
  illustrationBlock,
  norm,
  normTitle,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock } from "./maths-rich-types";

/**
 * Aides partagées des adaptateurs d’informatique (tronc commun MPSI/PCSI).
 *
 * Les JSON éditoriaux d’informatique mêlent prose LaTeX et code Python
 * verbatim : la prose passe par `normInfo` (même normalisation que la
 * physique, backticks retirés), tandis que le code est conservé tel quel
 * dans des blocs `code` rendus échappés — jamais interprétés comme du
 * Markdown (les `**`, `$` et indentations du code restent intacts).
 */

export { animationBlock, exerciseBlock, illustrationBlock, norm, normTitle };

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

/** Prose des cours d’informatique : normalisation riche sans backticks résiduels. */
export function normInfo(value: string | undefined | null): string | undefined {
  if (typeof value !== "string") return undefined;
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
    title: normTitle(title),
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
