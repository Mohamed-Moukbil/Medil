import rawContent from "./info-mp2i-exploration-exhaustive.json";
import {
  animationBlock,
  codeBlock,
  frameCaption,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Exploration exhaustive. » (informatique MP2I 4.2).
 *
 * Le JSON éditorial (`info-mp2i-exploration-exhaustive.json`) découpe le
 * cours en 7 modules hétérogènes (résumé, concepts clés, méthode de preuve,
 * analyse de complexité, tableaux et statistiques, illustrations ASCII/SVG,
 * animations et traces, blocs de code C/OCaml, techniques, pièges). Chaque
 * module devient une partie à une sous-partie ; les champs annexes propres
 * à chaque module sont rendus génériquement (tableaux si lignes d’objets,
 * listes à puces si chaînes, texte labellisé si dictionnaire) ; le code est
 * conservé verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  explication?: string;
  code?: string;
  complexite_temps?: string;
  complexite_espace?: string;
};
type RawModule = {
  titre?: string;
  resume?: string;
  concepts_cles?: { terme?: string; definition?: string }[];
  methode_preuve_concours?: string[];
  analyse_complexite?: Record<string, unknown>;
  illustration_ascii?: string[];
  illustration_svg?: string;
  illustrations_svg?: Record<string, string>;
  animation_svg?: string;
  animation_trace?: { description?: string; frames?: unknown[] };
  animation_trace_parties?: { description?: string; frames?: unknown[] };
  animation_trace_permutations?: { description?: string; frames?: unknown[] };
  animation_traces?: Record<string, { description?: string; frames?: unknown[] }>;
  techniques_cles?: { technique?: string; effet?: string }[];
  pieges_frequents?: { piege?: string; symptome?: string; fix?: string }[];
  comparatif_paradigmes?: Record<string, unknown>[];
  blocs_de_code?: RawCode[];
  [key: string]: unknown;
};
type RawChapter = {
  metadata?: { titre?: string };
  modules?: RawModule[];
};

const source = rawContent as unknown as RawChapter;

const KNOWN_KEYS = new Set([
  "id",
  "titre",
  "resume",
  "concepts_cles",
  "methode_preuve_concours",
  "analyse_complexite",
  "illustration_ascii",
  "illustration_svg",
  "illustrations_svg",
  "animation_svg",
  "animation_trace",
  "animation_trace_parties",
  "animation_trace_permutations",
  "animation_traces",
  "techniques_cles",
  "pieges_frequents",
  "comparatif_paradigmes",
  "blocs_de_code",
]);

function humanize(key: string): string {
  const words = key.replace(/_/g, " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : key;
}

function rowsTable(title: string, rows: Record<string, unknown>[]): MathsRichBlock[] {
  const keys = Object.keys(rows[0]);
  return [
    {
      type: "truth_table",
      title,
      headers: keys.map((key) => humanize(key)),
      rows: rows.map((row) =>
        keys.map((key) => {
          const value = row[key];
          return normInfo(
            typeof value === "boolean" ? (value ? "Oui" : "Non") : String(value ?? ""),
          ) ?? "";
        }),
      ),
    },
  ];
}

function genericBlocks(key: string, value: unknown): MathsRichBlock[] {
  if (typeof value === "string" && value.trim())
    return [{ type: "text", content: normInfo(value) }];
  if (Array.isArray(value) && value.length) {
    if (value.every((item) => typeof item === "string"))
      return [
        {
          type: "text",
          content: normInfo(
            `**${humanize(key)}**\n\n${value.map((item) => `- ${item}`).join("\n")}`,
          ),
        },
      ];
    if (value.every((item) => item && typeof item === "object"))
      return rowsTable(humanize(key), value as Record<string, unknown>[]);
    return [
      {
        type: "text",
        content: normInfo(
          `**${humanize(key)}**\n\n${value.map((item) => `- ${String(item)}`).join("\n")}`,
        ),
      },
    ];
  }
  if (value && typeof value === "object") {
    const text = labelledDictText(value as Record<string, unknown>);
    return text ? [{ type: "text", content: normInfo(text) }] : [];
  }
  return [];
}

function mediaBlock(title: string | undefined, svg: string | undefined): MathsRichBlock[] {
  if (!svg) return [];
  return [
    svg.includes("<animate")
      ? animationBlock(title, undefined, svg)
      : illustrationBlock(title, undefined, svg),
  ];
}

function traceBlock(
  title: string,
  trace: { description?: string; frames?: unknown[] } | undefined,
): MathsRichBlock[] {
  if (!trace) return [];
  return [
    animationBlock(
      title,
      normInfo(frameCaption(trace.frames) ?? trace.description),
    ),
  ];
}

function moduleBlocks(module: RawModule): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  for (const concept of module.concepts_cles ?? []) {
    blocks.push({
      type: "definition",
      title: concept.terme,
      content: normInfo(concept.definition),
    });
  }
  if (module.methode_preuve_concours?.length)
    blocks.push({
      type: "text",
      content: normInfo(
        `**Méthode de preuve (concours)**\n\n${module.methode_preuve_concours.map((item) => `- ${item}`).join("\n")}`,
      ),
    });
  if (module.analyse_complexite) {
    const text = labelledDictText(module.analyse_complexite);
    if (text) blocks.push({ type: "text", content: normInfo(text) });
  }
  for (const technique of module.techniques_cles ?? []) {
    blocks.push({
      type: "definition",
      title: technique.technique,
      content: normInfo(technique.effet),
    });
  }
  if (module.comparatif_paradigmes?.length)
    blocks.push(...rowsTable("Comparatif des paradigmes", module.comparatif_paradigmes));

  for (const [key, value] of Object.entries(module)) {
    if (!KNOWN_KEYS.has(key)) blocks.push(...genericBlocks(key, value));
  }

  if (module.illustration_ascii?.length) {
    const ascii = codeBlock("Schéma ASCII", module.illustration_ascii.join("\n"), null);
    if (ascii) blocks.push(ascii);
  }
  blocks.push(...mediaBlock(module.titre, module.illustration_svg));
  for (const [name, svg] of Object.entries(module.illustrations_svg ?? {})) {
    blocks.push(...mediaBlock(humanize(name), svg));
  }
  blocks.push(...mediaBlock(module.titre, module.animation_svg));
  blocks.push(...traceBlock("Trace d’exécution", module.animation_trace));
  blocks.push(...traceBlock("Trace : parties", module.animation_trace_parties));
  blocks.push(...traceBlock("Trace : permutations", module.animation_trace_permutations));
  for (const [name, trace] of Object.entries(module.animation_traces ?? {})) {
    blocks.push(...traceBlock(humanize(name), trace));
  }

  for (const code of module.blocs_de_code ?? []) {
    if (code.explication)
      blocks.push({ type: "text", content: normInfo(code.explication) });
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    const meta: string[] = [];
    if (code.complexite_temps)
      meta.push(`**Complexité temporelle.** ${code.complexite_temps}`);
    if (code.complexite_espace)
      meta.push(`**Complexité spatiale.** ${code.complexite_espace}`);
    if (meta.length) blocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  }

  for (const piege of module.pieges_frequents ?? []) {
    blocks.push({
      type: "warning",
      title: piege.piege,
      content: normInfo(piegeParts(piege)),
    });
  }

  return blocks;
}

function piegeParts(piege: { symptome?: string; fix?: string }): string {
  return [
    piege.symptome ? `**Symptôme.** ${piege.symptome}` : "",
    piege.fix ? `**Correction.** ${piege.fix}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const INFO_MP2I_EXPLORATION_EXHAUSTIVE_CONTENT: MathsRichChapterContent = {
  introduction: normInfo(source.metadata?.titre) ?? "",
  sections: (source.modules ?? []).map((module, moduleIndex) => ({
    id: String(moduleIndex + 1),
    title: stripTitleNumber(module.titre ?? `Module ${moduleIndex + 1}`),
    intro: normInfo(module.resume),
    subsections: [
      {
        id: `${moduleIndex + 1}.1`,
        title: stripTitleNumber(module.titre ?? ""),
        blocks: moduleBlocks(module),
      },
    ],
  })),
};
