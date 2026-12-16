import rawContent from "./info-modules-bibliotheques.json";
import {
  animationBlock,
  codeBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Utilisation de modules, de bibliothèques. »
 * (informatique tronc commun 1.4).
 *
 * Le JSON éditorial (`info-modules-bibliotheques.json`) découpe le cours
 * en 5 chapitres (`resume_cours`, `blocs_de_code` avec sorties attendues,
 * illustration animée SVG sur les chapitres 1, 3 et 4). Chaque chapitre
 * devient une partie à une sous-partie ; le code Python est conservé
 * verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  description?: string;
  langage?: string;
  code?: string;
  sortie_attendue?: string;
};
type RawChapitre = {
  titre: string;
  resume_cours?: string[];
  illustration_animee_svg?: string;
  blocs_de_code?: RawCode[];
};
type RawChapter = { chapitres: RawChapitre[] };

const source = rawContent as unknown as RawChapter;

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normInfo((chapitre.resume_cours ?? []).join("\n\n")) },
  ];

  for (const code of chapitre.blocs_de_code ?? []) {
    if (code.description) {
      blocks.push({ type: "text", content: normInfo(code.description) });
    }
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    if (code.sortie_attendue) {
      blocks.push({
        type: "remark",
        title: "Sortie attendue",
        content: normInfo(code.sortie_attendue),
      });
    }
  }

  if (chapitre.illustration_animee_svg) {
    blocks.push(
      animationBlock(
        stripTitleNumber(chapitre.titre),
        undefined,
        chapitre.illustration_animee_svg,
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

export const INFO_MODULES_BIBLIOTHEQUES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
