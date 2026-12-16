import rawContent from "./physique-protection-synthese.json";
import {
  displayFormula,
  objectivesIntro,
} from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre PCSI « Protection de groupes caractéristiques et stratégie de
 * synthèse ».
 *
 * Le JSON éditorial (`physique-protection-synthese.json`, source
 * `cours_protection_strategie_synthese_pcsi.json`) découpe le cours en
 * 15 pages de blocs `contenu_cours` (`sous_titre`, `texte`,
 * `formules_latex`), chacune avec un exemple d’application, une
 * illustration SVG et une animation SMIL réelle. Chaque page devient une
 * partie et chaque bloc de cours une sous-partie.
 */

type RawContenu = {
  sous_titre?: string;
  texte?: string;
  formules_latex?: string[];
};
type RawMedia = {
  titre?: string;
  title?: string;
  legende?: string;
  description?: string;
  svg?: string;
};
type RawPage = {
  page_number: number;
  chapitre?: string;
  titre: string;
  objectifs_pedagogiques?: string[];
  contenu_cours?: RawContenu[];
  exemple_application?: { titre?: string; enonce?: string; solution?: string };
  illustration?: RawMedia;
  animation?: RawMedia;
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

/** Retire « 1.1. » / « 1.1 » en tête de titre. */
function stripTitleNumber(title: string): string {
  return title.replace(/^\d+(?:\.\d+)*\.?\s+/, "").trim() || title;
}

function contenuBlocks(contenu: RawContenu): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: norm(contenu.texte) },
  ];
  if (contenu.formules_latex?.length) {
    blocks.push({
      type: "method",
      title: "Formules",
      content: norm(contenu.formules_latex.map(displayFormula).join("\n\n")),
    });
  }
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.contenu_cours ?? []).map((contenu, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripTitleNumber(contenu.sous_titre ?? ""),
      blocks: contenuBlocks(contenu),
    }));

    const tail: MathsRichBlock[] = [];
    if (page.exemple_application?.enonce) {
      tail.push({
        type: "example",
        title: norm(page.exemple_application.titre),
        statement: norm(page.exemple_application.enonce),
        solution: norm(page.exemple_application.solution),
      });
    }
    if (page.illustration?.svg) {
      tail.push(
        illustrationBlock(
          page.illustration.titre ?? page.illustration.title,
          page.illustration.legende,
          page.illustration.svg,
        ),
      );
    }
    const animation = page.animation;
    if (animation && (animation.titre || animation.title)) {
      tail.push(
        animationBlock(
          animation.titre ?? animation.title,
          animation.description,
          animation.svg,
        ),
      );
    }
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.titre,
      intro: objectivesIntro(page.objectifs_pedagogiques, page.chapitre),
      subsections,
    };
  },
);

export const PHYSIQUE_PROTECTION_SYNTHESE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
