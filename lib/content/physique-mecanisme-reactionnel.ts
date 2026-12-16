import rawContent from "./physique-mecanisme-reactionnel.json";
import {
  displayFormula,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import {
  animationBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre PCSI « Transformations de la matière : évolution d’un système
 * et mécanisme réactionnel ».
 *
 * Le JSON éditorial (`physique-mecanisme-reactionnel.json`, source
 * `Transformations de la matière : évolution d’un système et mécanisme
 * réactionnel pcsi.json`) découpe le cours en 15 pages de blocs
 * `contenu_cours` (`section`, `texte_latex`, `formules_cles?`,
 * `point_vigilance_concours?`, `demonstration_ou_methode?`), chacune avec
 * un exemple d’application, une illustration SVG et une animation SMIL
 * réelle. Chaque page devient une partie et chaque bloc une sous-partie.
 */

type RawContenu = {
  section?: string;
  texte_latex?: string;
  formules_cles?: string[];
  point_vigilance_concours?: string;
  demonstration_ou_methode?: string;
};
type RawMedia = {
  titre?: string;
  title?: string;
  description?: string;
  legende?: string;
  code_svg?: string;
  code_animation_svg?: string;
  svg?: string;
};
type RawPage = {
  page_numero: number;
  partie?: string;
  titre: string;
  objectifs_pedagogiques?: string[];
  contenu_cours?: RawContenu[];
  exemple_application?: { enonce?: string; resolution_latex?: string };
  illustration?: RawMedia;
  animation?: RawMedia;
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function contenuBlocks(contenu: RawContenu): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: norm(contenu.texte_latex) },
  ];

  if (contenu.formules_cles?.length) {
    blocks.push({
      type: "method",
      title: "Formules clés",
      content: norm(contenu.formules_cles.map(displayFormula).join("\n\n")),
    });
  }

  if (contenu.demonstration_ou_methode) {
    blocks.push({
      type: "proof",
      target: stripNumbering(contenu.section ?? "Méthode"),
      content: norm(contenu.demonstration_ou_methode),
    });
  }

  if (contenu.point_vigilance_concours) {
    blocks.push({
      type: "warning",
      title: "Point de vigilance",
      content: norm(contenu.point_vigilance_concours),
    });
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.contenu_cours ?? []).map((contenu, index) => ({
      id: `${pageIndex + 1}.${index + 1}`,
      title: stripNumbering(contenu.section ?? ""),
      blocks: contenuBlocks(contenu),
    }));

    const tail: MathsRichBlock[] = [];
    if (page.exemple_application?.enonce) {
      tail.push({
        type: "example",
        title: "Exemple d’application",
        statement: norm(page.exemple_application.enonce),
        solution: norm(page.exemple_application.resolution_latex),
      });
    }
    const illustration = page.illustration;
    if (illustration && (illustration.code_svg || illustration.svg)) {
      tail.push(
        illustrationBlock(
          illustration.titre ?? illustration.title,
          illustration.description ?? illustration.legende,
          illustration.code_svg ?? illustration.svg,
        ),
      );
    }
    const animation = page.animation;
    if (animation && (animation.titre || animation.title)) {
      tail.push(
        animationBlock(
          animation.titre ?? animation.title,
          animation.description,
          animation.code_animation_svg ?? animation.svg,
        ),
      );
    }
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.titre,
      intro: objectivesIntro(page.objectifs_pedagogiques, page.partie),
      subsections,
    };
  },
);

export const PHYSIQUE_MECANISME_REACTIONNEL_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
