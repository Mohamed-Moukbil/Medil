import rawContent from "./info-boucles-imbriquees.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Algorithmes opérant sur une structure séquentielle par
 * boucles imbriquées. » (informatique tronc commun 1.3).
 *
 * Le JSON éditorial (`info-boucles-imbriquees.json`) découpe le cours en
 * 5 sections de formes hétérogènes (définitions et typologie, algorithmes
 * de recherche avec traces, tris en place détaillés, tableau comparatif,
 * exercices) ; chaque section devient une partie. Le code Python est
 * conservé verbatim dans des blocs `code` ; les traces d’animation sans
 * SVG sont résumées en animations SMIL générées.
 */

type RawCodeBlock = { titre?: string; langage?: string; code?: string; description?: string };
type RawAlgorithme = {
  nom?: string;
  principe?: string;
  proprietes?: Record<string, unknown>;
  illustration_svg?: string;
  code_block?: { langage?: string; code?: string };
  preuve_et_complexite?: Record<string, unknown>;
  animation_trace?: Record<string, unknown>[];
};
type RawSection = {
  titre: string;
  cours?: Record<string, unknown>;
  illustration_svg?: string;
  code_blocks?: RawCodeBlock[];
  animation_trace?: { algorithme?: string; frames?: Record<string, unknown>[] };
  algorithmes?: RawAlgorithme[];
  tableau_comparatif?: Record<string, unknown>[];
  exercices?: { enonce?: string; solution_code?: string }[];
};
type RawChapter = { sections: RawSection[] };

const source = rawContent as unknown as RawChapter;

function frameCaption(frames: Record<string, unknown>[] | undefined): string | undefined {
  const parts = (frames ?? []).map((frame) =>
    Object.values(frame)
      .map((value) => String(value))
      .join(" "),
  );
  if (!parts.length) return undefined;
  const caption = parts.join(" · ");
  return caption.length > 400 ? `${caption.slice(0, 400)}…` : caption;
}

function codeEntries(codes: RawCodeBlock[] | undefined): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  for (const code of codes ?? []) {
    if (code.description) {
      blocks.push({ type: "text", content: normInfo(code.description) });
    }
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
  }
  return blocks;
}

function coursText(cours: Record<string, unknown> | undefined): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  for (const [key, value] of Object.entries(cours ?? {})) {
    if (key === "typologie_parcours" && Array.isArray(value) && value.length) {
      const rows = value as Record<string, unknown>[];
      const keys = Object.keys(rows[0]);
      const headerLabels: Record<string, string> = {
        nom: "Parcours",
        domaine: "Domaine des indices",
        nombre_iterations: "Itérations",
        usage: "Usage",
      };
      blocks.push({
        type: "truth_table",
        title: "Typologie des parcours doubles",
        headers: keys.map(
          (entryKey) =>
            headerLabels[entryKey] ??
            entryKey.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
        ),
        rows: rows.map((row) =>
          keys.map((entryKey) => normInfo(String(row[entryKey] ?? "")) ?? ""),
        ),
      });
    } else if (typeof value === "string") {
      blocks.push({ type: "text", content: normInfo(value) });
    } else if (value && typeof value === "object") {
      blocks.push({
        type: "text",
        content: normInfo(labelledDictText(value as Record<string, unknown>)),
      });
    }
  }
  return blocks;
}

function sectionPart(
  section: RawSection,
  partIndex: number,
): MathsRichChapterContent["sections"][number] {
  const title = stripTitleNumber(section.titre);
  const subsections: MathsRichChapterContent["sections"][number]["subsections"] =
    [];

  const addSubsection = (subTitle: string, blocks: MathsRichBlock[]) => {
    if (!blocks.length) return;
    subsections.push({
      id: `${partIndex}.${subsections.length + 1}`,
      title: subTitle,
      blocks,
    });
  };

  if (section.algorithmes?.length) {
    addSubsection("Définitions clés", coursText(section.cours));
    for (const algorithme of section.algorithmes) {
      const blocks: MathsRichBlock[] = [];
      if (algorithme.principe) {
        blocks.push({ type: "text", content: normInfo(algorithme.principe) });
      }
      if (algorithme.proprietes) {
        blocks.push({
          type: "remark",
          title: "Propriétés",
          content: normInfo(labelledDictText(algorithme.proprietes)),
        });
      }
      const code = codeBlock(
        algorithme.nom,
        algorithme.code_block?.code,
        algorithme.code_block?.langage,
      );
      if (code) blocks.push(code);
      if (algorithme.preuve_et_complexite) {
        blocks.push({
          type: "proof",
          target: algorithme.nom ?? title,
          content: normInfo(labelledDictText(algorithme.preuve_et_complexite)),
        });
      }
      if (algorithme.illustration_svg) {
        blocks.push(
          illustrationBlock(undefined, undefined, algorithme.illustration_svg),
        );
      }
      if (algorithme.animation_trace?.length) {
        blocks.push(
          animationBlock(
            algorithme.nom,
            normInfo(frameCaption(algorithme.animation_trace)),
          ),
        );
      }
      addSubsection(algorithme.nom ?? title, blocks);
    }
  } else if (section.tableau_comparatif?.length) {
    const rows = section.tableau_comparatif;
    const keys = Object.keys(rows[0]);
    const headerLabels: Record<string, string> = {
      algorithme: "Algorithme",
      meilleur_cas: "Meilleur cas",
      pire_cas: "Pire cas",
      espace_auxiliaire: "Espace auxiliaire",
      en_place: "En place",
      stable: "Stable",
    };
    addSubsection(title, [
      {
        type: "truth_table",
        title: "Synthèse comparative des complexités",
        headers: keys.map(
          (key) =>
            headerLabels[key] ??
            key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
        ),
        rows: rows.map((row) =>
          keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
        ),
      },
    ]);
  } else if (section.exercices?.length) {
    for (const exercice of section.exercices) {
      const blocks: MathsRichBlock[] = [
        exerciseBlock(undefined, exercice.enonce, undefined, "Exercice"),
      ];
      const code = codeBlock("Solution", exercice.solution_code);
      if (code) blocks.push(code);
      addSubsection("Exercice corrigé", blocks);
    }
  } else {
    const blocks: MathsRichBlock[] = [
      ...coursText(section.cours),
      ...codeEntries(section.code_blocks),
    ];
    if (section.illustration_svg) {
      blocks.push(
        illustrationBlock(undefined, undefined, section.illustration_svg),
      );
    }
    if (section.animation_trace) {
      blocks.push(
        animationBlock(
          section.animation_trace.algorithme ?? title,
          normInfo(frameCaption(section.animation_trace.frames)),
        ),
      );
    }
    addSubsection(title, blocks);
  }

  return {
    id: String(partIndex),
    title,
    subsections,
  };
}

const sections: MathsRichChapterContent["sections"] = source.sections.map(
  (section, index) => sectionPart(section, index + 1),
);

export const INFO_BOUCLES_IMBRIQUEES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
