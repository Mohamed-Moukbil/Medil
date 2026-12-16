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

/** Prose des cours d’informatique : normalisation riche sans backticks résiduels. */
export function normInfo(value: string | undefined | null): string | undefined {
  const normalized = norm(value);
  return normalized ? normalized.replace(/`/g, "") : normalized;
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
