import rawContent from "./info-graphes-plus-courts-chemins.json";
import { objectivesIntro } from "./physique-rich-helpers";
import {
  animationBlock,
  bullets,
  codeBlock,
  frameCaption,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Bases des graphes, plus courts chemins. »
 * (informatique tronc commun 2.3).
 *
 * Le JSON éditorial (`info-graphes-plus-courts-chemins.json`) découpe le
 * cours en 6 modules (`objectifs`, `notions_cles`, représentations,
 * illustrations/animations SMIL, traces BFS/DFS/Dijkstra/Bellman-Ford en
 * données, blocs de code) ; le unite de synthèse (tableau comparatif et
 * arbre de décision) est inclus comme partie dédiée. Chaque unite
 * devient une partie à une sous-partie ; le code Python est conservé
 * verbatim et les traces sont converties en animations générées.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  description?: string;
  code?: string;
  complexite?: Record<string, unknown> | string;
  sortie_execution_verifiee?: string;
  pieges_concours?: string[];
};
type RawMedia = {
  type?: string;
  legende?: string;
  svg?: string;
};
type RawTrace = {
  frames?: unknown[];
  passes?: unknown[];
};
type RawModule = {
  titre: string;
  objectifs?: string[];
  notions_cles?: { terme?: string; definition?: string }[];
  comparatif_representations?: Record<string, unknown>[];
  tableau_comparatif?: Record<string, unknown>[];
  arbre_decision?: string[];
  schema_ascii?: string;
  illustrations_svg?: RawMedia[];
  animations_donnees?: Record<string, RawTrace>;
  blocs_code?: RawCode[];
};
type RawChapter = { modules: RawModule[] };

const source = rawContent as unknown as RawChapter;

function truthTable(
  title: string,
  rows: Record<string, unknown>[],
  headerLabels: Record<string, string>,
): MathsRichBlock {
  const keys = Object.keys(rows[0]);
  return {
    type: "truth_table",
    title,
    headers: keys.map(
      (key) =>
        headerLabels[key] ??
        key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
    ),
    rows: rows.map((row) =>
      keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
    ),
  };
}

function codeEntries(codes: RawCode[] | undefined): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  for (const code of codes ?? []) {
    if (code.description) {
      blocks.push({ type: "text", content: normInfo(code.description) });
    }
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    if (code.complexite) {
      blocks.push({
        type: "method",
        title: "Complexités",
        content: normInfo(
          typeof code.complexite === "string"
            ? code.complexite
            : labelledDictText(code.complexite),
        ),
      });
    }
    if (code.sortie_execution_verifiee) {
      blocks.push({
        type: "remark",
        title: "Sortie vérifiée",
        content: normInfo(code.sortie_execution_verifiee),
      });
    }
    if (code.pieges_concours?.length) {
      blocks.push({
        type: "warning",
        title: "Pièges de concours",
        content: normInfo(bullets(code.pieges_concours)),
      });
    }
  }
  return blocks;
}

function moduleBlocks(unite: RawModule): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  for (const notion of unite.notions_cles ?? []) {
    blocks.push({
      type: "definition",
      title: normInfo(notion.terme),
      content: normInfo(notion.definition),
    });
  }

  if (unite.comparatif_representations?.length) {
    blocks.push(
      truthTable("Comparatif des représentations", unite.comparatif_representations, {
        structure: "Structure",
        memoire: "Mémoire",
        tester_arete_uv: "Tester l’arête u–v",
        enumerer_voisins: "Énumérer les voisins",
        usage_ideal: "Usage idéal",
      }),
    );
  }

  if (unite.tableau_comparatif?.length) {
    blocks.push(
      truthTable("Tableau comparatif des algorithmes", unite.tableau_comparatif, {
        algorithme: "Algorithme",
        poids: "Poids",
        cycles_negatifs: "Cycles négatifs",
        objectif: "Objectif",
        temps: "Temps",
        structure: "Structure",
      }),
    );
  }

  if (unite.arbre_decision?.length) {
    blocks.push({
      type: "method",
      title: "Arbre de décision concours",
      content: normInfo(bullets(unite.arbre_decision)),
    });
  }

  const ascii = codeBlock("Schéma ASCII", unite.schema_ascii, null);
  if (ascii) blocks.push(ascii);

  blocks.push(...codeEntries(unite.blocs_code));

  for (const media of unite.illustrations_svg ?? []) {
    if (!media.svg) continue;
    if (media.type === "animation_smil") {
      blocks.push(animationBlock(undefined, normInfo(media.legende), media.svg));
    } else {
      blocks.push(illustrationBlock(undefined, media.legende, media.svg));
    }
  }

  for (const [nom, trace] of Object.entries(unite.animations_donnees ?? {})) {
    const frames = trace.frames ?? trace.passes;
    blocks.push(
      animationBlock(
        nom.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
        normInfo(frameCaption(frames)),
      ),
    );
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.modules.map(
  (unite, moduleIndex) => ({
    id: String(moduleIndex + 1),
    title: stripTitleNumber(unite.titre),
    intro: objectivesIntro(unite.objectifs),
    subsections: [
      {
        id: `${moduleIndex + 1}.1`,
        title: stripTitleNumber(unite.titre),
        blocks: moduleBlocks(unite),
      },
    ],
  }),
);

export const INFO_GRAPHES_PLUS_COURTS_CHEMINS_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
