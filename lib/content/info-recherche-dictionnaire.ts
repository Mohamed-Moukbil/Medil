import rawContent from "./info-recherche-dictionnaire.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Recherche séquentielle dans un tableau. Dictionnaire. »
 * (informatique tronc commun 1.1).
 *
 * Le JSON éditorial (`info-recherche-dictionnaire.json`) découpe le cours
 * en 2 chapitres de 3 sections (`contenu`, `blocs_de_code`), avec un
 * schéma ASCII et une animation SVG par chapitre. Le tableau comparatif
 * des complexités et l’exercice type concours forment la partie annexe.
 * Chaque chapitre devient une partie et chaque section une sous-partie ;
 * le code Python est conservé verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  description?: string;
  code?: string;
};
type RawSection = {
  sous_titre?: string;
  contenu?: string;
  blocs_de_code?: RawCode[];
};
type RawChapitre = {
  titre: string;
  resume?: string;
  sections?: RawSection[];
  illustrations_et_animations?: {
    schema_ascii?: string;
    animation_svg?: string;
  };
};
type RawRow = Record<string, unknown>;
type RawChapter = {
  chapitres: RawChapitre[];
  tableau_comparatif_complexites?: RawRow[];
  exercice_type_concours?: {
    enonce?: string;
    indication?: string;
    correction_code?: string;
  };
};

const source = rawContent as unknown as RawChapter;

const TABLE_HEADER_LABELS: Record<string, string> = {
  operation: "Opération",
  tableau_list: "Tableau (list)",
  dictionnaire_dict: "Dictionnaire (dict)",
};

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normInfo(section.contenu) },
  ];
  for (const code of section.blocs_de_code ?? []) {
    if (code.description) {
      blocks.push({ type: "text", content: normInfo(code.description) });
    }
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
  }
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapitre, chapitreIndex) => {
    const subsections = (chapitre.sections ?? []).map((section, index) => ({
      id: `${chapitreIndex + 1}.${index + 1}`,
      title: stripTitleNumber(section.sous_titre ?? ""),
      blocks: sectionBlocks(section),
    }));

    const media = chapitre.illustrations_et_animations;
    const tail: MathsRichBlock[] = [];
    const ascii = codeBlock("Schéma", media?.schema_ascii, null);
    if (ascii) tail.push(ascii);
    if (media?.animation_svg) {
      tail.push(
        animationBlock(
          stripTitleNumber(chapitre.titre),
          undefined,
          media.animation_svg,
        ),
      );
    }
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(chapitreIndex + 1),
      title: stripTitleNumber(chapitre.titre),
      intro: normInfo(chapitre.resume),
      subsections,
    };
  },
);

const annexSubsections: MathsRichChapterContent["sections"][number]["subsections"] =
  [];

if (source.tableau_comparatif_complexites?.length) {
  const rows = source.tableau_comparatif_complexites;
  const keys = Object.keys(rows[0]);
  annexSubsections.push({
    id: `${sections.length + 1}.${annexSubsections.length + 1}`,
    title: "Tableau comparatif des complexités",
    blocks: [
      {
        type: "truth_table",
        title: "Complexités comparées",
        headers: keys.map(
          (key) =>
            TABLE_HEADER_LABELS[key] ??
            key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
        ),
        rows: rows.map((row) =>
          keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
        ),
      },
    ],
  });
}

if (source.exercice_type_concours?.enonce) {
  const exercice = source.exercice_type_concours;
  const blocks: MathsRichBlock[] = [
    exerciseBlock(
      "Exercice type concours",
      exercice.enonce,
      exercice.indication,
      "Exercice",
    ),
  ];
  const correction = codeBlock("Correction", exercice.correction_code);
  if (correction) blocks.push(correction);
  annexSubsections.push({
    id: `${sections.length + 1}.${annexSubsections.length + 1}`,
    title: "Exercice type concours",
    blocks,
  });
}

if (annexSubsections.length > 0) {
  sections.push({
    id: String(sections.length + 1),
    title: "Annexes — complexités et exercice type concours",
    subsections: annexSubsections,
  });
}

export const INFO_RECHERCHE_DICTIONNAIRE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
