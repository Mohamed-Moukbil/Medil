import rawContent from "./physique-moment-cinetique.json";
import { objectivesIntro, stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  typedBlocks,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Moment cinétique » (MPSI 2.5).
 *
 * Le JSON éditorial (`physique-moment-cinetique.json`) découpe le cours en
 * 15 pages de sections typées (`introduction`, `definition`, `theoreme`,
 * `methode`, `exemple`, `remarque`, `exercice` en `contenu_latex`). Chaque
 * page devient une partie, chaque section une sous-partie ; les 15
 * illustrations SVG et les 5 animations SMIL réelles de la source sont
 * rattachées à la dernière sous-partie de leur page.
 */

type RawBlock = Record<string, unknown>;
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  description?: string;
  caption?: string;
  svg?: string;
  svg_animation?: string;
};
type RawPage = {
  page_number: number;
  titre: string;
  resume_page?: string;
  sections?: RawBlock[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.sections ?? []).map((section, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripNumbering(String(section.titre ?? "")),
      blocks: typedBlocks(section),
    }));

    const tail = [
      ...(page.illustrations ?? []).map((media) =>
        illustrationBlock(media.titre ?? media.title, media.description ?? media.caption, media.svg),
      ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(media.titre ?? media.title, media.description, media.svg_animation),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    } else if (tail.length > 0) {
      subsections.push({
        id: `${pageIndex + 1}.1`,
        title: page.titre,
        blocks: tail,
      });
    }

    return {
      id: String(pageIndex + 1),
      title: page.titre,
      intro: objectivesIntro(undefined, page.resume_page),
      subsections,
    };
  },
);

export const PHYSIQUE_MOMENT_CINETIQUE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
