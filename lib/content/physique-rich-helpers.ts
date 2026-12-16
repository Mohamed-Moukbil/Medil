import { normalizeRichText } from "./maths-editorial-normalize";
import type { MathsRichBlock } from "./maths-rich-types";

/**
 * Aides partagées des adaptateurs physique (signaux, circuits, mécanique…).
 *
 * Les JSON éditoriaux de physique ont des schémas hétérogènes d’un cours à
 * l’autre : ces helpers convertissent leurs champs récurrents (objectifs,
 * formules LaTeX brutes ou délimitées, tableaux, champs annexes nommés)
 * vers les blocs riches, et normalisent le texte comme les chapitres de
 * maths (`normalizeRichText`).
 */

export function normalizeText(value: string | undefined): string | undefined {
  return normalizeRichText(value);
}

/** Ramène une formule brute ou `$…$` / `$$…$$` à un bloc display `$$…$$`. */
export function displayFormula(latex: string): string {
  const trimmed = latex.trim();
  if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
    const inner = trimmed.slice(2, -2);
    // `$…$` imbriqué dans un bloc display : KaTeX refuse `$` en mode math,
    // on retire les délimiteurs internes en conservant leur contenu.
    return inner.includes("$") ? `$$${inner.replace(/\$/g, "")}$$` : trimmed;
  }
  if (trimmed.startsWith("$") && trimmed.endsWith("$") && trimmed.length > 1) {
    const inner = trimmed.slice(1, -1).trim();
    // Entrée mixte (`$…$ avec $…$`, `$…$, $…$`) : les `$` internes
    // délimitent leurs propres segments — on la laisse telle quelle
    // plutôt que de retirer les délimiteurs externes (KaTeX échouerait).
    if (inner.includes("$")) return trimmed;
    return `$$${inner}$$`;
  }
  // Texte libre contenant des segments `$…$` (par ex. « Condition : $Q > …$ ») :
  // l’envelopper en `$$…$$` produirait des délimiteurs internes invalides —
  // on le laisse tel quel, ses segments inline seront rendus séparément.
  if (trimmed.includes("$")) return trimmed;
  return `$$${trimmed}$$`;
}

export function textBlock(content: string): MathsRichBlock {
  return { type: "text", content: normalizeText(content) };
}

/** Bloc texte préfixé du titre en gras (les blocs `text` n’affichent pas de titre). */
export function titledTextBlock(title: string, parts: string[]): MathsRichBlock {
  const body = parts.filter(Boolean).join("\n\n");
  return textBlock(body ? `**${title}**\n\n${body}` : `**${title}**`);
}

/**
 * Média sans binaire exploitable (référence externe morte, simple description
 * « à générer »…) : conservé sous forme de bloc texte titre + légende.
 */
export function describedMediaBlock(title: string, ...parts: string[]): MathsRichBlock {
  return titledTextBlock(title, parts);
}

/** Bloc « Formules » à partir de formules LaTeX brutes. */
export function formulaMethodBlock(title: string, formules: string[]): MathsRichBlock {
  return {
    type: "method",
    title,
    content: normalizeText(formules.map(displayFormula).join("\n\n")),
  };
}

/** Introduction de partie : résumé éventuel + liste des objectifs pédagogiques. */
export function objectivesIntro(
  objectifs: string[] | undefined,
  extra?: string,
): string | undefined {
  const parts: string[] = [];
  if (extra) parts.push(extra);
  if (objectifs?.length) {
    parts.push(
      `**Objectifs de cette partie**\n${objectifs.map((item) => `- ${item}`).join("\n")}`,
    );
  }
  return normalizeText(parts.filter(Boolean).join("\n\n"));
}

/** Retire le numéro de section en tête (« 2.1 Titre » → « Titre »). */
export function stripNumbering(title: string): string {
  return title.replace(/^\d+(?:\.\d+)*\s+/, "").trim() || title;
}

const FIELD_LABELS: Record<string, string> = {
  loi_constitution: "Loi constitutive",
  bilan_energetique: "Bilan énergétique",
  energie_stockee: "Énergie stockée",
  unites: "Unités",
  convention: "Convention",
  continuite: "Continuité",
  interpretation: "Interprétation",
  condition: "Condition",
  application: "Application",
  proprietes: "Propriétés",
  description: "Description",
  formule: "Formule",
  formules_latex: "Formules",
  latex: "Formule",
  enonce: "Énoncé",
  solution: "Solution",
  corrige: "Corrigé",
  correction: "Correction",
  remarque: "Remarque",
  question: "Question",
  racines: "Racines",
  forme_solution: "Forme de la solution",
  equation_canonique: "Équation canonique",
  temps_caracteristiques: "Temps caractéristiques",
  resultats: "Résultats",
  regles_calcul: "Règles de calcul",
  proprietes_latex: "Propriétés",
  latex_conclusion: "Conclusion",
  latex_solution: "Solution",
  solution_particuliere: "Solution particulière",
  limite: "Limite",
  valeur: "Valeur",
};

/** Champs dont la valeur se suffit à elle-même, sans libellé ajouté. */
const NO_LABEL_KEYS = new Set(["suite_texte", "resultat", "texte", "nom", "titre", "question"]);

export function humanizeField(key: string): string {
  const labelled = FIELD_LABELS[key];
  if (labelled) return labelled;
  const words = key.replace(/_/g, " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : key;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringField(key: string, value: string): string {
  if (NO_LABEL_KEYS.has(key)) return value;
  const label = humanizeField(key);
  const trimmed = value.trim();
  return trimmed.startsWith("$$") ? `**${label}.**\n\n${value}` : `**${label}.** ${value}`;
}

/**
 * Aplatit les champs annexes d’un bloc éditorial (dipôles, régimes, objets
 * imbriqués…) en paragraphes Markdown, dans l’ordre du JSON source.
 * Les valeurs déjà en `$$…$$` sont conservées telles quelles.
 */
export function flattenFields(
  record: Record<string, unknown>,
  exclude: ReadonlySet<string>,
): string[] {
  const parts: string[] = [];

  for (const [key, value] of Object.entries(record)) {
    if (exclude.has(key) || value === null || value === undefined) continue;

    if (typeof value === "string") {
      if (value.trim()) parts.push(stringField(key, value));
      continue;
    }

    if (Array.isArray(value)) {
      if (value.length === 0) continue;
      if (value.every((item) => typeof item === "string")) {
        const items = value as string[];
        if (key === "formules_latex") {
          parts.push(items.map(displayFormula).join("\n\n"));
        } else if (NO_LABEL_KEYS.has(key)) {
          parts.push(items.map((item) => `- ${item}`).join("\n"));
        } else {
          parts.push(`**${humanizeField(key)}.**\n\n${items.map((item) => `- ${item}`).join("\n")}`);
        }
      } else {
        for (const item of value) {
          if (!isRecord(item)) continue;
          const heading =
            (typeof item.nom === "string" && item.nom) ||
            (typeof item.question === "string" && item.question) ||
            (typeof item.titre === "string" && item.titre) ||
            undefined;
          if (heading) parts.push(`**${heading}**`);
          parts.push(
            ...flattenFields(item, new Set(["nom", "question", "titre"])),
          );
        }
      }
      continue;
    }

    if (isRecord(value)) {
      if (!NO_LABEL_KEYS.has(key)) parts.push(`**${humanizeField(key)}.**`);
      parts.push(...flattenFields(value, new Set()));
    }
  }

  return parts;
}

/** Corps générique d’un bloc éditorial : texte, latex, items, remarque, puis champs annexes. */
export function genericBody(block: Record<string, unknown>): string {
  const parts: string[] = [];
  const texte = block.texte;
  if (typeof texte === "string" && texte) parts.push(texte);

  const latex = block.latex;
  if (typeof latex === "string" && latex) parts.push(displayFormula(latex));

  const items = block.items;
  if (Array.isArray(items)) {
    const lines = items.filter((item): item is string => typeof item === "string");
    if (lines.length) parts.push(lines.map((item) => `- ${item}`).join("\n"));
  }

  const cas = block.cas;
  if (Array.isArray(cas)) {
    const lines = cas.filter((item): item is string => typeof item === "string");
    if (lines.length) parts.push(lines.map((item) => `- ${item}`).join("\n"));
  }

  const remarque = block.remarque;
  if (typeof remarque === "string" && remarque) {
    parts.push(`**Remarque.** ${remarque}`);
  }

  parts.push(
    ...flattenFields(
      block,
      new Set([
        "type",
        "titre",
        "nom",
        "texte",
        "latex",
        "remarque",
        "items",
        "cas",
        "colonnes",
        "lignes",
        "enonce",
        "questions_et_corriges",
      ]),
    ),
  );

  return parts.filter(Boolean).join("\n\n");
}
