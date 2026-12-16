import rawContent from "./physique-reactivite-organique.json";
import { objectivesIntro, stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre PCSI « Réactivité des espèces organiques et premières
 * applications en synthèse ».
 *
 * Le JSON éditorial (`physique-reactivite-organique.json`, source
 * `Réactivité des espèces organiques et premières applications en
 * synthèse pcsi .json`) découpe le cours en 15 pages d’un seul bloc
 * `cours_latex`, avec des exemples et applications, un point méthode de
 * concours, une illustration SVG (chaîne seule) et une animation décrite
 * par étapes CSS sans SVG. Chaque page devient une partie à une
 * sous-partie ; les animations sans binaire sont remplacées par des
 * SVG/SMIL générés à partir de leurs étapes.
 */

type RawAnimation = {
  titre?: string;
  title?: string;
  etapes?: { t?: string; description?: string }[];
};
type RawPage = {
  page: number;
  titre: string;
  objectifs_programme?: string[];
  cours_latex?: string;
  exemples_et_applications?: string[];
  illustration_svg?: string;
  animation?: RawAnimation;
  point_methode_concours?: string;
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function animationCaption(animation: RawAnimation | undefined): string | undefined {
  const descriptions = (animation?.etapes ?? [])
    .map((etape) => etape.description)
    .filter((description): description is string => Boolean(description));
  if (!descriptions.length) return undefined;
  const caption = descriptions.join(" · ");
  return caption.length > 400 ? `${caption.slice(0, 400)}…` : caption;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const blocks: MathsRichBlock[] = [
      { type: "text", content: norm(page.cours_latex) },
    ];

    for (const exemple of page.exemples_et_applications ?? []) {
      blocks.push({ type: "example", content: norm(exemple) });
    }

    if (page.point_methode_concours) {
      blocks.push({
        type: "remark",
        title: "Point méthode concours",
        content: norm(page.point_methode_concours),
      });
    }

    if (page.illustration_svg) {
      blocks.push(
        illustrationBlock(undefined, undefined, page.illustration_svg),
      );
    }

    const animation = page.animation;
    if (animation && (animation.titre || animation.title)) {
      blocks.push(
        animationBlock(
          animation.titre ?? animation.title,
          animationCaption(animation),
        ),
      );
    }

    return {
      id: String(pageIndex + 1),
      title: page.titre,
      intro: objectivesIntro(page.objectifs_programme),
      subsections: [
        {
          id: `${pageIndex + 1}.1`,
          title: stripNumbering(page.titre),
          blocks,
        },
      ],
    };
  },
);

export const PHYSIQUE_REACTIVITE_ORGANIQUE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
