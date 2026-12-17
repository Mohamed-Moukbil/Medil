import rawContent from "./info-dictionnaires-programmation-dynamique.json";
import {
  animationBlock,
  bullets,
  codeBlock,
  exerciseBlock,
  frameCaption,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Dictionnaires et programmation dynamique. »
 * (informatique tronc commun 3.2).
 *
 * Le JSON éditorial (`info-dictionnaires-programmation-dynamique.json`)
 * découpe le cours en 6 modules de sections (`resume`, points essentiels,
 * tableaux de complexités/comparatifs, illustrations ASCII/SVG,
 * animations par traces, blocs de code) ; le unite d’exercices corrigés
 * et la fiche mémo (méthodes dict + squelettes) forment les parties
 * annexes. Chaque unite devient une partie et chaque section une
 * sous-partie ; le code Python est conservé verbatim.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  explication?: string;
  description?: string;
  complexite_temps?: string;
  complexite_espace?: string;
  code?: string;
  sortie_attendue?: string;
  points_cles?: string[];
};
type RawSection = {
  titre: string;
  resume?: string;
  points_essentiels?: string[];
  conditions_application?: { nom?: string; detail?: string }[];
  methode_5_etapes?: string[];
  tableau_complexites?: Record<string, unknown>[];
  comparaison_approches?: Record<string, unknown>[];
  tableau_comparatif?: Record<string, unknown>[];
  tableau_recap?: Record<string, unknown>[];
  illustrations?: { ascii?: string; svg?: string; svg_anime?: string };
  animations?: { titre?: string; description?: string; frames?: unknown[] }[];
  blocs_de_code?: RawCode[];
};
type RawExercice = {
  numero?: string | number;
  titre?: string;
  enonce?: string;
  indice?: string;
  solution_code?: { titre?: string; langage?: string; code?: string };
};
type RawModule = {
  titre: string;
  sections?: RawSection[];
  exercices?: RawExercice[];
};
type RawChapter = {
  modules: RawModule[];
  annexe_fiche_memo?: {
    titre?: string;
    methodes_dict_indispensables?: string[];
    blocs_de_code?: RawCode[];
  };
};

const source = rawContent as unknown as RawChapter;

function truthTable(
  title: string,
  rows: Record<string, unknown>[],
): MathsRichBlock {
  const keys = Object.keys(rows[0]);
  return {
    type: "truth_table",
    title,
    headers: keys.map((key) =>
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
    const description = code.explication ?? code.description;
    if (description) {
      blocks.push({ type: "text", content: normInfo(description) });
    }
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    const complexites: Record<string, unknown> = {};
    if (code.complexite_temps) complexites.complexite_temps = code.complexite_temps;
    if (code.complexite_espace) complexites.complexite_espace = code.complexite_espace;
    if (Object.keys(complexites).length) {
      blocks.push({
        type: "method",
        title: "Complexités",
        content: normInfo(labelledDictText(complexites)),
      });
    }
    const sortieParts: string[] = [];
    if (code.sortie_attendue) sortieParts.push(code.sortie_attendue);
    if (code.points_cles?.length) sortieParts.push(bullets(code.points_cles));
    if (sortieParts.length) {
      blocks.push({
        type: "remark",
        title: "Sortie et points clés",
        content: normInfo(sortieParts.join("\n\n")),
      });
    }
  }
  return blocks;
}

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  if (section.resume) {
    blocks.push({ type: "text", content: normInfo(section.resume) });
  }

  if (section.points_essentiels?.length) {
    blocks.push({
      type: "method",
      title: "Points essentiels",
      content: normInfo(bullets(section.points_essentiels)),
    });
  }

  for (const condition of section.conditions_application ?? []) {
    blocks.push({
      type: "definition",
      title: normInfo(condition.nom),
      content: normInfo(condition.detail),
    });
  }

  if (section.methode_5_etapes?.length) {
    blocks.push({
      type: "method",
      title: "Méthode PD en 5 étapes",
      content: normInfo(section.methode_5_etapes.join("\n\n")),
    });
  }

  if (section.tableau_complexites?.length) {
    blocks.push(truthTable("Complexités", section.tableau_complexites));
  }
  if (section.comparaison_approches?.length) {
    blocks.push(
      truthTable("Comparaison des approches", section.comparaison_approches),
    );
  }
  if (section.tableau_comparatif?.length) {
    blocks.push(
      truthTable("Tableau comparatif", section.tableau_comparatif),
    );
  }
  if (section.tableau_recap?.length) {
    blocks.push(truthTable("Tableau récapitulatif", section.tableau_recap));
  }

  blocks.push(...codeEntries(section.blocs_de_code));

  const illustrations = section.illustrations;
  if (illustrations?.ascii) {
    const ascii = codeBlock("Schéma ASCII", illustrations.ascii, null);
    if (ascii) blocks.push(ascii);
  }
  if (illustrations?.svg) {
    blocks.push(illustrationBlock(undefined, undefined, illustrations.svg));
  }
  if (illustrations?.svg_anime) {
    blocks.push(
      animationBlock(stripTitleNumber(section.titre), undefined, illustrations.svg_anime),
    );
  }

  for (const animation of section.animations ?? []) {
    blocks.push(
      animationBlock(
        animation.titre,
        normInfo(frameCaption(animation.frames) ?? animation.description),
      ),
    );
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = [];
source.modules.forEach((unite, moduleIndex) => {
  const partIndex = sections.length + 1;
  const subsections: MathsRichChapterContent["sections"][number]["subsections"] = [];

  for (const section of unite.sections ?? []) {
    subsections.push({
      id: `${partIndex}.${subsections.length + 1}`,
      title: stripTitleNumber(section.titre),
      blocks: sectionBlocks(section),
    });
  }

  for (const exercice of unite.exercices ?? []) {
    const blocks: MathsRichBlock[] = [
      exerciseBlock(exercice.titre, exercice.enonce, undefined, "Exercice"),
    ];
    if (exercice.indice) {
      blocks.push({
        type: "remark",
        title: "Indice",
        content: normInfo(exercice.indice),
      });
    }
    const code = codeBlock(
      exercice.solution_code?.titre ?? "Correction",
      exercice.solution_code?.code,
      exercice.solution_code?.langage,
    );
    if (code) blocks.push(code);
    subsections.push({
      id: `${partIndex}.${subsections.length + 1}`,
      title: stripTitleNumber(exercice.titre ?? `Exercice ${moduleIndex + 1}`),
      blocks,
    });
  }

  sections.push({
    id: String(partIndex),
    title: stripTitleNumber(unite.titre),
    subsections,
  });
});

const annexe = source.annexe_fiche_memo;
if (annexe && (annexe.methodes_dict_indispensables?.length || annexe.blocs_de_code?.length)) {
  const partIndex = sections.length + 1;
  const blocks: MathsRichBlock[] = [];
  if (annexe.methodes_dict_indispensables?.length) {
    blocks.push({
      type: "method",
      title: "Méthodes dict indispensables",
      content: normInfo(bullets(annexe.methodes_dict_indispensables)),
    });
  }
  blocks.push(...codeEntries(annexe.blocs_de_code));
  sections.push({
    id: String(partIndex),
    title: stripTitleNumber(annexe.titre ?? "Fiche mémo"),
    subsections: [
      {
        id: `${partIndex}.1`,
        title: stripTitleNumber(annexe.titre ?? "Fiche mémo"),
        blocks,
      },
    ],
  });
}

export const INFO_DICTIONNAIRES_PROGRAMMATION_DYNAMIQUE_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
