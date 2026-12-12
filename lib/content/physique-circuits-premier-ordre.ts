import rawContent from "./physique-circuits-premier-ordre.json";
import {
  describedMediaBlock,
  displayFormula,
  normalizeText,
  objectivesIntro,
  stripNumbering,
  textBlock,
  titledTextBlock,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Circuit linéaire du premier ordre ».
 *
 * Le JSON éditorial (`physique-circuits-premier-ordre.json`) découpe le
 * cours en 15 pages : sections en `contenu_latex`, formulaire par page
 * (`formules_cles`), remarque de concours et médias hétérogènes par page
 * (SVG inline, tableau de valeurs, texte comparatif, image générée…).
 * Les médias sans binaire exploitable (TikZ non rendu, image générée par
 * référence, GIF décrit sans fichier) sont conservés en texte descriptif,
 * à l’exception du TikZ qui est ignoré.
 */

type RawMedia = {
  type?: string;
  id?: string;
  titre?: string;
  svg?: string;
  contenu?: string;
  tikz?: string;
  donnees?: Record<string, unknown>[];
  reference_rendu?: string;
};

type RawPage = {
  numero_page: number;
  titre_page: string;
  objectifs_pedagogiques?: string[];
  sections?: { sous_titre: string; contenu_latex: string }[];
  formules_cles?: { nom: string; latex: string; unite?: string }[];
  illustrations_et_animations?: RawMedia[];
  remarques_methodologiques_concours?: string;
};

type RawChapter = {
  metadata?: {
    medias_visuels?: {
      animations_gif?: { id: string; description_pedagogique?: string }[];
    };
  };
  pages: RawPage[];
};

const source = rawContent as unknown as RawChapter;

const gifDescriptions = new Map(
  (source.metadata?.medias_visuels?.animations_gif ?? []).map((gif) => [
    gif.id,
    gif.description_pedagogique,
  ]),
);

const TABLE_HEADERS: Record<string, string> = {
  t_sur_tau: "t/τ",
  exp_moins_t_sur_tau: "exp(−t/τ)",
  avancement_pourcent: "Avancement (%)",
};

function valuesTableBlock(media: RawMedia, title: string): MathsRichBlock {
  const rows = media.donnees ?? [];
  const keys = rows.length > 0 ? Object.keys(rows[0]) : [];
  return {
    type: "truth_table",
    title,
    headers: keys.map(
      (key) => TABLE_HEADERS[key] ?? normalizeText(key.replace(/_/g, " ")) ?? "",
    ),
    rows: rows.map((row) => keys.map((key) => normalizeText(String(row[key] ?? "")) ?? "")),
  };
}

function mediaToBlock(media: RawMedia): MathsRichBlock | null {
  const title = media.titre ?? "Illustration";
  switch (media.type) {
    case "schema_svg":
      return media.svg
        ? {
            type: "illustration",
            title: normalizeText(title),
            description: title,
            svg: media.svg,
          }
        : describedMediaBlock(title);
    case "tableau_valeurs":
      return valuesTableBlock(media, title);
    case "tableau_comparatif_latex":
      return media.contenu ? titledTextBlock(title, [media.contenu]) : null;
    case "code_tikz":
      return null;
    case "gif_anime": {
      const description = media.id ? gifDescriptions.get(media.id) : undefined;
      return describedMediaBlock(title, description ?? "");
    }
    case "image_generee":
    default:
      return describedMediaBlock(title);
  }
}

const sections: MathsRichChapterContent["sections"] = source.pages.map((page) => {
  const subsections = (page.sections ?? []).map((section, index) => ({
    id: `${page.numero_page}.${index + 1}`,
    title: stripNumbering(section.sous_titre),
    blocks: [textBlock(section.contenu_latex)],
  }));

  const tail: MathsRichBlock[] = [];

  if (page.formules_cles?.length) {
    tail.push({
      type: "method",
      title: "Formules clés",
      content: normalizeText(
        page.formules_cles
          .map(
            (formule) =>
              `**${formule.nom}**${formule.unite ? ` (${formule.unite})` : ""}\n\n${displayFormula(formule.latex)}`,
          )
          .join("\n\n"),
      ),
    });
  }

  if (page.remarques_methodologiques_concours) {
    tail.push({
      type: "remark",
      title: "Remarque méthodologique",
      content: normalizeText(page.remarques_methodologiques_concours),
    });
  }

  for (const media of page.illustrations_et_animations ?? []) {
    const block = mediaToBlock(media);
    if (block) tail.push(block);
  }

  if (tail.length > 0 && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push(...tail);
  }

  return {
    id: String(page.numero_page),
    title: page.titre_page,
    intro: objectivesIntro(page.objectifs_pedagogiques),
    subsections,
  };
});

export const PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
