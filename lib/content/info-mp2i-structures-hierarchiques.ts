import rawContent from "./info-mp2i-structures-hierarchiques.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  frameCaption,
  illustrationBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import { displayFormula } from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Structures de données hiérarchiques. » (informatique MP2I 3.3).
 *
 * Le JSON éditorial (`info-mp2i-structures-hierarchiques.json`) découpe le
 * cours en 6 chapitres de sections contenant des blocs typés (définitions,
 * théorèmes, remarques-pièges, illustrations, animations SVG, code C/OCaml,
 * texte Markdown), plus des exercices corrigés par chapitre ; la synthèse
 * comparative (complexités, checklist, patterns de code) forme la partie
 * annexe. Chaque chapitre devient une partie, chaque section une
 * sous-partie ; le code est conservé verbatim dans des blocs `code`.
 */

type RawTypedBlock = {
  type?: string;
  titre?: string;
  terme?: string;
  nom?: string;
  enonce?: string;
  explication?: string;
  markdown?: string;
  contenu?: string;
  description?: string;
  format?: string;
  svg?: string;
  frames?: unknown[];
  formules_latex?: string[];
  preuve_etapes?: string[];
  langage?: string;
  code?: string;
  complexite?: { temps?: string; espace?: string };
};
type RawSection = { titre?: string; contenu?: RawTypedBlock[] };
type RawExercice = {
  titre?: string;
  enonce?: string;
  indices?: string[];
  solution_explication?: string;
  solution_code?: { langage?: string; code?: string };
};
type RawChapitre = {
  titre?: string;
  resume?: string;
  notions_cles?: string[];
  sections?: RawSection[];
  exercices_corriges?: RawExercice[];
};
type RawChapter = {
  metadata?: { titre?: string };
  chapitres?: RawChapitre[];
  synthese_comparative?: {
    tableau_complexites?: Record<string, unknown>[];
    checklist_colles_ds?: string[];
    aide_memoire_code_patterns?: { nom?: string; astuce?: string }[];
  };
};

const source = rawContent as unknown as RawChapter;

function typedBlock(block: RawTypedBlock): MathsRichBlock[] {
  switch (block.type) {
    case "definition": {
      const parts: string[] = [];
      if (block.enonce) parts.push(block.enonce);
      if (block.formules_latex?.length)
        parts.push(block.formules_latex.map(displayFormula).join("\n\n"));
      return [
        {
          type: "definition",
          title: block.terme ?? block.titre,
          content: normInfo(parts.join("\n\n")),
        },
      ];
    }
    case "theoreme": {
      const out: MathsRichBlock[] = [
        { type: "theorem", title: block.nom, content: normInfo(block.enonce) },
      ];
      if (block.preuve_etapes?.length)
        out.push({
          type: "proof",
          target: block.nom ?? "Théorème",
          content: normInfo(
            block.preuve_etapes.map((item, index) => `${index + 1}. ${item}`).join("\n\n"),
          ),
        });
      return out;
    }
    case "remarque_piege":
      return [
        {
          type: "warning",
          title: block.titre,
          content: normInfo(block.explication),
        },
      ];
    case "code": {
      const out: MathsRichBlock[] = [];
      if (block.description)
        out.push({ type: "text", content: normInfo(block.description) });
      const code = codeBlock(block.titre, block.code, block.langage);
      if (code) out.push(code);
      const meta: string[] = [];
      if (block.complexite?.temps)
        meta.push(`**Complexité temporelle.** ${block.complexite.temps}`);
      if (block.complexite?.espace)
        meta.push(`**Complexité spatiale.** ${block.complexite.espace}`);
      if (meta.length) out.push({ type: "text", content: normInfo(meta.join("\n\n")) });
      return out;
    }
    case "animation": {
      if (block.svg?.includes("<animate"))
        return [animationBlock(block.titre, block.description, block.svg)];
      if (block.svg) return [illustrationBlock(block.titre, block.description, block.svg)];
      return [
        animationBlock(
          block.titre,
          normInfo(frameCaption(block.frames) ?? block.description),
        ),
      ];
    }
    case "illustration": {
      if (block.format === "svg" && block.contenu?.trim().startsWith("<svg")) {
        return [illustrationBlock(block.titre, block.description, block.contenu)];
      }
      const out: MathsRichBlock[] = [];
      if (block.description)
        out.push({ type: "text", content: normInfo(block.description) });
      const ascii = codeBlock(block.titre ?? "Schéma", block.contenu, null);
      if (ascii) out.push(ascii);
      return out;
    }
    case "texte":
      return [{ type: "text", content: normInfo(block.markdown ?? block.contenu) }];
    default: {
      const body = block.contenu ?? block.enonce ?? block.explication ?? block.markdown;
      return body ? [{ type: "text", content: normInfo(body) }] : [];
    }
  }
}

function exerciceBlocks(exercices: RawExercice[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const exo of exercices ?? []) {
    const statement = [
      exo.enonce,
      exo.indices?.length
        ? `**Indices.**\n\n${exo.indices.map((item) => `- ${item}`).join("\n")}`
        : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    out.push(
      exerciseBlock(exo.titre, statement || undefined, exo.solution_explication, "Exercice corrigé"),
    );
    const code = codeBlock(
      "Solution",
      exo.solution_code?.code,
      exo.solution_code?.langage,
    );
    if (code) out.push(code);
  }
  return out;
}

const sections: MathsRichChapterContent["sections"] = (source.chapitres ?? []).map(
  (chapitre, chapitreIndex) => {
    const subsections: MathsRichChapterContent["sections"][number]["subsections"] = (
      chapitre.sections ?? []
    ).map((section, sectionIndex) => {
      const blocks = (section.contenu ?? []).flatMap(typedBlock);
      if (sectionIndex === (chapitre.sections?.length ?? 0) - 1) {
        blocks.push(...exerciceBlocks(chapitre.exercices_corriges));
      }
      return {
        id: `${chapitreIndex + 1}.${sectionIndex + 1}`,
        title: stripTitleNumber(section.titre ?? ""),
        blocks,
      };
    });
    return {
      id: String(chapitreIndex + 1),
      title: stripTitleNumber(chapitre.titre ?? `Chapitre ${chapitreIndex + 1}`),
      intro: normInfo(
        [
          chapitre.resume,
          chapitre.notions_cles?.length
            ? `**Notions clés.**\n\n${chapitre.notions_cles.map((item) => `- ${item}`).join("\n")}`
            : "",
        ]
          .filter(Boolean)
          .join("\n\n"),
      ),
      subsections,
    };
  },
);

const synthese = source.synthese_comparative;
const annexBlocks: MathsRichBlock[] = [];
if (synthese?.tableau_complexites?.length) {
  const rows = synthese.tableau_complexites;
  const keys = Object.keys(rows[0]);
  annexBlocks.push({
    type: "truth_table",
    title: "Comparatif des complexités",
    headers: keys.map((key) =>
      key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
    ),
    rows: rows.map((row) => keys.map((key) => normInfo(String(row[key] ?? "")) ?? "")),
  });
}
if (synthese?.checklist_colles_ds?.length)
  annexBlocks.push({
    type: "text",
    content: normInfo(
      `**Checklist colles / DS**\n\n${synthese.checklist_colles_ds.map((item) => `- ${item}`).join("\n")}`,
    ),
  });
for (const pattern of synthese?.aide_memoire_code_patterns ?? []) {
  annexBlocks.push({
    type: "text",
    content: normInfo(
      `**${pattern.nom ?? "Pattern"}**\n\n${pattern.astuce ?? ""}`,
    ),
  });
}
if (annexBlocks.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexe : synthèse comparative",
    subsections: [
      { id: `${partIndex}.1`, title: "Complexités, checklist et patterns", blocks: annexBlocks },
    ],
  });
}

export const INFO_MP2I_STRUCTURES_HIERARCHIQUES_CONTENT: MathsRichChapterContent = {
  introduction: normInfo(source.metadata?.titre) ?? "",
  sections,
};
