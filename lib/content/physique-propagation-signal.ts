import rawContent from "./physique-propagation-signal.json";
import {
  describedMediaBlock,
  normalizeText,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Propagation d’un signal ».
 *
 * Le JSON éditorial (`physique-propagation-signal.json`) découpe le cours
 * en 15 pages de blocs typés (`definition`, `theoreme_ou_loi`,
 * `demonstration`, `exercice_application`…). Chaque bloc devient une
 * sous-partie ; les illustrations SVG inline sont conservées et les
 * animations SMIL sont rendues en blocs `animation` (le code TikZ et la
 * simulation interactive ne sont pas repris).
 */

type RawBlock = {
  type?: string;
  titre?: string;
  texte?: string;
  enonce?: string;
  correction_detaillee?: string;
};

type RawPage = {
  page_numero: number;
  titre_page: string;
  sous_titre?: string;
  objectifs_pedagogiques?: string[];
  contenu?: RawBlock[];
  illustrations?: { titre?: string; legende?: string; svg_code?: string }[];
  animations?: { titre?: string; description_pedagogique?: string; svg_anime?: string }[];
};

type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function blockToBlocks(block: RawBlock): MathsRichBlock[] {
  const title = stripNumbering(block.titre ?? "");
  const content = normalizeText(block.texte);

  if (block.type === "exercice_application") {
    return [
      {
        type: "exercise",
        label: "Exercice d’application",
        title: title || undefined,
        statement: normalizeText(block.enonce),
        solution: normalizeText(block.correction_detaillee),
      },
    ];
  }

  switch (block.type) {
    case "demonstration":
      return [
        { type: "proof", target: title || "Démonstration", content },
      ];
    case "definition":
      return [{ type: "definition", title: title || undefined, content }];
    case "theoreme_ou_loi":
      return [{ type: "theorem", title: title || undefined, content }];
    case "exemple_physique":
      return [{ type: "example", title: title || undefined, content }];
    case "remarque_methode":
      return [{ type: "remark", title: title || undefined, content }];
    case "introduction":
      return [
        {
          type: "text",
          content: normalizeText(title ? `**${title}**\n\n${block.texte ?? ""}` : block.texte),
        },
      ];
    default:
      return [
        {
          type: "text",
          content: normalizeText(title ? `**${title}**\n\n${block.texte ?? ""}` : block.texte),
        },
      ];
  }
}

const sections: MathsRichChapterContent["sections"] = source.pages.map((page) => {
  const subsections = (page.contenu ?? []).map((block, index) => ({
    id: `${page.page_numero}.${index + 1}`,
    title: stripNumbering(block.titre ?? ""),
    blocks: blockToBlocks(block),
  }));

  const tail: MathsRichBlock[] = [];

  for (const illustration of page.illustrations ?? []) {
    if (illustration.svg_code) {
      tail.push({
        type: "illustration",
        title: normalizeText(illustration.titre),
        caption: normalizeText(illustration.legende),
        description: illustration.titre,
        svg: illustration.svg_code,
      });
    } else if (illustration.titre) {
      tail.push(describedMediaBlock(illustration.titre, illustration.legende ?? ""));
    }
  }

  for (const animation of page.animations ?? []) {
    if (animation.svg_anime) {
      tail.push({
        type: "animation",
        title: normalizeText(animation.titre),
        caption: normalizeText(animation.description_pedagogique),
        description: animation.titre,
        svg: animation.svg_anime,
      });
    } else if (animation.titre) {
      tail.push(describedMediaBlock(animation.titre, animation.description_pedagogique ?? ""));
    }
  }

  if (tail.length > 0 && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push(...tail);
  }

  return {
    id: String(page.page_numero),
    title: page.titre_page,
    intro: objectivesIntro(page.objectifs_pedagogiques, page.sous_titre),
    subsections,
  };
});

export const PHYSIQUE_PROPAGATION_SIGNAL_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
