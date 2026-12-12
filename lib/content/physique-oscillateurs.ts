import rawContent from "./physique-oscillateurs.json";
import {
  describedMediaBlock,
  displayFormula,
  objectivesIntro,
  stripNumbering,
  textBlock,
} from "./physique-rich-helpers";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Oscillateurs libres et forcés ».
 *
 * Le JSON éditorial (`physique-oscillateurs.json`, clé `cours`) découpe
 * le cours en 15 pages d’items `{sous_titre, texte, latex?, details_latex?}`
 * — un item devient une sous-partie en un bloc texte (texte puis formules
 * en display). Illustrations et GIF n’y sont que décrits (titre, légende,
 * schéma/paramètres animés), sans binaire : ils sont conservés en texte
 * descriptif en fin de page.
 */

type RawItem = {
  sous_titre?: string;
  texte?: string;
  latex?: string;
  details_latex?: string;
};

type RawPage = {
  page: number;
  titre: string;
  objectifs_pedagogiques?: string[];
  contenu?: RawItem[];
  illustrations?: { titre?: string; legende?: string; description_schema?: string }[];
  gifs?: { titre?: string; legende?: string; parametres_animes?: string }[];
};

type RawChapter = { cours: { pages: RawPage[] } };

const source = rawContent as unknown as RawChapter;

const sections: MathsRichChapterContent["sections"] = source.cours.pages.map((page) => {
  const subsections = (page.contenu ?? []).map((item, index) => ({
    id: `${page.page}.${index + 1}`,
    title: stripNumbering(item.sous_titre ?? ""),
    blocks: [
      textBlock(
        [
          item.texte ?? "",
          item.latex ? displayFormula(item.latex) : "",
          item.details_latex ? displayFormula(item.details_latex) : "",
        ]
          .filter(Boolean)
          .join("\n\n"),
      ),
    ],
  }));

  const tail = [
    ...(page.illustrations ?? [])
      .filter((illustration) => illustration.titre)
      .map((illustration) =>
        describedMediaBlock(
          illustration.titre ?? "",
          illustration.legende ?? "",
          illustration.description_schema ?? "",
        ),
      ),
    ...(page.gifs ?? [])
      .filter((gif) => gif.titre)
      .map((gif) =>
        describedMediaBlock(gif.titre ?? "", gif.legende ?? "", gif.parametres_animes ?? ""),
      ),
  ];

  if (tail.length > 0 && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push(...tail);
  }

  return {
    id: String(page.page),
    title: page.titre,
    intro: objectivesIntro(page.objectifs_pedagogiques),
    subsections,
  };
});

export const PHYSIQUE_OSCILLATEURS_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
