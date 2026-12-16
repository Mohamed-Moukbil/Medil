import rawContent from "./info-matrices-images.json";
import {
  animationBlock,
  bullets,
  codeBlock,
  illustrationBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Matrices de pixels et images. » (informatique tronc commun 1.8).
 *
 * Le JSON éditorial (`info-matrices-images.json`) découpe le cours en
 * 5 chapitres (`resume`, `notions_cles`, `pieges_concours?`,
 * `blocs_de_code`, illustration/animation SVG ponctuelles) ; la fiche
 * synthèse de concours (correspondances rapides et checklist) forme la
 * partie annexe. Chaque chapitre devient une partie à une sous-partie ;
 * le code Python est conservé verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  explication?: string;
  description?: string;
  complexite?: string;
  code?: string;
};
type RawChapitre = {
  titre: string;
  resume?: string;
  notions_cles?: { nom?: string; detail?: string }[];
  pieges_concours?: string[];
  illustration_svg?: string;
  animation_svg?: string;
  blocs_de_code?: RawCode[];
};
type RawFiche = {
  correspondances_rapides?: { operation?: string; code_python?: string }[];
  checklist_verification_copie?: string[];
};
type RawChapter = {
  chapitres: RawChapitre[];
  fiche_synthese_concours?: RawFiche;
};

const source = rawContent as unknown as RawChapter;

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normInfo(chapitre.resume) },
  ];

  for (const notion of chapitre.notions_cles ?? []) {
    blocks.push({
      type: "definition",
      title: normInfo(notion.nom),
      content: normInfo(notion.detail),
    });
  }

  if (chapitre.pieges_concours?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges de concours",
      content: normInfo(bullets(chapitre.pieges_concours)),
    });
  }

  for (const code of chapitre.blocs_de_code ?? []) {
    const description = code.explication ?? code.description;
    if (description) {
      blocks.push({ type: "text", content: normInfo(description) });
    }
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    if (code.complexite) {
      blocks.push({
        type: "remark",
        title: "Complexité",
        content: normInfo(code.complexite),
      });
    }
  }

  if (chapitre.illustration_svg) {
    blocks.push(
      illustrationBlock(undefined, undefined, chapitre.illustration_svg),
    );
  }
  if (chapitre.animation_svg) {
    blocks.push(
      animationBlock(
        stripTitleNumber(chapitre.titre),
        undefined,
        chapitre.animation_svg,
      ),
    );
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre),
    subsections: [
      {
        id: `${chapitreIndex + 1}.1`,
        title: stripTitleNumber(chapitre.titre),
        blocks: chapitreBlocks(chapitre),
      },
    ],
  }),
);

const fiche = source.fiche_synthese_concours;
if (
  fiche &&
  (fiche.correspondances_rapides?.length || fiche.checklist_verification_copie?.length)
) {
  const partIndex = sections.length + 1;
  const blocks: MathsRichBlock[] = [];
  for (const correspondance of fiche.correspondances_rapides ?? []) {
    const block = codeBlock(
      correspondance.operation,
      correspondance.code_python,
    );
    if (block) blocks.push(block);
  }
  if (fiche.checklist_verification_copie?.length) {
    blocks.push({
      type: "method",
      title: "Checklist de vérification de copie",
      content: normInfo(bullets(fiche.checklist_verification_copie)),
    });
  }
  sections.push({
    id: String(partIndex),
    title: "Fiche synthèse concours",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Correspondances rapides et checklist",
        blocks,
      },
    ],
  });
}

export const INFO_MATRICES_IMAGES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
