import rawContent from "./info-algorithmes-dichotomiques.json";
import {
  animationBlock,
  bullets,
  codeBlock,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Algorithmes dichotomiques. » (informatique tronc commun 1.5).
 *
 * Le JSON éditorial (`info-algorithmes-dichotomiques.json`) découpe le
 * cours en 3 chapitres (`principe`, `preconditions`, `preuves_mpsi`,
 * `complexite`, `code_python`, illustration SVG et animation par étapes
 * sans SVG) ; les pièges classiques de concours forment la partie annexe.
 * Chaque chapitre devient une partie à une sous-partie ; les animations
 * par étapes sont remplacées par des SVG/SMIL générés résumant la trace.
 */

type RawAnimation = {
  etapes?: Record<string, unknown>[];
};
type RawChapitre = {
  titre: string;
  principe?: string;
  preconditions?: string[];
  illustration_svg?: string;
  animation?: RawAnimation;
  preuves_mpsi?: Record<string, unknown>;
  complexite?: Record<string, unknown>;
  code_python?: string;
};
type RawChapter = {
  chapitres: RawChapitre[];
  pieges_classiques_concours?: string[];
};

const source = rawContent as unknown as RawChapter;

function traceCaption(animation: RawAnimation | undefined): string | undefined {
  const steps = (animation?.etapes ?? []).map((etape) =>
    Object.values(etape)
      .map((value) => String(value))
      .join(" "),
  );
  if (!steps.length) return undefined;
  const caption = steps.join(" · ");
  return caption.length > 400 ? `${caption.slice(0, 400)}…` : caption;
}

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normInfo(chapitre.principe) },
  ];

  if (chapitre.preconditions?.length) {
    blocks.push({
      type: "remark",
      title: "Préconditions",
      content: normInfo(bullets(chapitre.preconditions)),
    });
  }

  if (chapitre.preuves_mpsi) {
    blocks.push({
      type: "proof",
      target: stripTitleNumber(chapitre.titre),
      content: normInfo(labelledDictText(chapitre.preuves_mpsi)),
    });
  }

  if (chapitre.complexite) {
    blocks.push({
      type: "method",
      title: "Complexité",
      content: normInfo(labelledDictText(chapitre.complexite)),
    });
  }

  const code = codeBlock("Code Python", chapitre.code_python);
  if (code) blocks.push(code);

  if (chapitre.illustration_svg) {
    blocks.push(
      illustrationBlock(undefined, undefined, chapitre.illustration_svg),
    );
  }

  blocks.push(
    animationBlock(
      stripTitleNumber(chapitre.titre),
      normInfo(traceCaption(chapitre.animation)),
    ),
  );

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

if (source.pieges_classiques_concours?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Pièges classiques de concours",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Pièges classiques",
        blocks: [
          {
            type: "warning",
            title: "Pièges classiques",
            content: normInfo(bullets(source.pieges_classiques_concours)),
          },
        ],
      },
    ],
  });
}

export const INFO_ALGORITHMES_DICHOTOMIQUES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
