import rawContent from "./physique-statique-des-fluides.json";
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
 * Chapitre PCSI « Statique des fluides dans un référentiel galiléen ».
 *
 * Le JSON éditorial (`physique-statique-des-fluides.json`, source
 * `cours_statique_des_fluides_pcsi.json`) découpe le cours en 15 pages de
 * blocs `contenu_cours` (`section`, `texte`), avec des formules clés par
 * page (`nom`, `latex`), une illustration SVG et une animation SMIL
 * réelle par page. Chaque page devient une partie et chaque bloc une
 * sous-partie ; les formules clés de la page sont rattachées à sa
 * dernière sous-partie.
 */

type RawContenu = {
  section?: string;
  texte?: string;
};
type RawFormule = { nom?: string; latex?: string };
type RawMedia = {
  titre?: string;
  title?: string;
  legende?: string;
  description?: string;
  description_animation?: string;
  svg_code?: string;
  svg_anime?: string;
  svg?: string;
};
type RawPage = {
  page: number;
  titre: string;
  sous_titre?: string;
  objectifs_pedagogiques?: string[];
  contenu_cours?: RawContenu[];
  formules_cles?: RawFormule[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.pages.map(
  (page, pageIndex) => {
    const subsections = (page.contenu_cours ?? []).map((contenu, index) => {
      const blocks: MathsRichBlock[] = [
        { type: "text", content: norm(contenu.texte) },
      ];
      return {
        id: `${pageIndex + 1}.${index + 1}`,
        title: stripNumbering(contenu.section ?? ""),
        blocks,
      };
    });

    const tail: MathsRichBlock[] = [];
    if (page.formules_cles?.length) {
      tail.push({
        type: "method",
        title: "Formules clés",
        content: norm(
          page.formules_cles
            .map((formule) =>
              [
                formule.nom ? `**${formule.nom}**` : "",
                formule.latex ? displayFormula(formule.latex) : "",
              ]
                .filter(Boolean)
                .join("\n\n"),
            )
            .join("\n\n"),
        ),
      });
    }
    tail.push(
      ...(page.illustrations ?? [])
        .filter((media) => media.svg_code ?? media.svg)
        .map((media) =>
          illustrationBlock(
            media.titre ?? media.title,
            media.legende,
            media.svg_code ?? media.svg,
          ),
        ),
      ...(page.animations ?? []).map((media) =>
        animationBlock(
          media.titre ?? media.title,
          media.description_animation ?? media.description,
          media.svg_anime ?? media.svg,
        ),
      ),
    );
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(pageIndex + 1),
      title: page.titre,
      intro: objectivesIntro(page.objectifs_pedagogiques, page.sous_titre),
      subsections,
    };
  },
);

export const PHYSIQUE_STATIQUE_DES_FLUIDES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
