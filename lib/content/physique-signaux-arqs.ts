import rawContent from "./physique-signaux-arqs.json";
import {
  describedMediaBlock,
  genericBody,
  normalizeText,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Signaux électriques dans l’ARQS ».
 *
 * Le JSON éditorial (`physique-signaux-arqs.json`) découpe le cours en
 * 15 pages de blocs hétérogènes (`definition`, `dipôle`, tableaux,
 * `probleme_corrige`…). Chaque bloc devient une sous-partie ; les types
 * connus sont rendus en blocs riches dédiés, les autres en texte titré
 * (corps générique : texte, latex, items, remarque, champs annexes).
 * Les illustrations SVG inline sont conservées ; l’animation GIF de la
 * page 2 est servie depuis `public/` (binaire fourni avec le JSON source).
 */

type RawBlock = Record<string, unknown> & {
  type?: string;
  titre?: string;
  nom?: string;
};

type RawPage = {
  page_number: number;
  titre: string;
  objectifs_pedagogiques?: string[];
  contenu?: RawBlock[];
  illustrations?: { legende?: string; svg_diagram?: string }[];
  gif_animation?: { titre?: string; description_animation?: string } | null;
  point_methode?: string;
};

type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

const GIF_BASE_URL = "/cours/physique/signaux-electriques-arqs";
/** GIF de la page 2 (maille RLC en régime sinusoïdal), fourni en binaire. */
const GIF_BY_PAGE: Record<number, { fichier: string; width: number; height: number }> = {
  2: { fichier: "gif_01_rlc_arqs.gif", width: 640, height: 360 },
};

function blockTitle(block: RawBlock): string {
  const raw = block.titre ?? block.nom ?? "";
  return stripNumbering(raw);
}

function tableBlock(block: RawBlock, title: string): MathsRichBlock {
  const colonnes = Array.isArray(block.colonnes) ? block.colonnes : [];
  const lignes = Array.isArray(block.lignes) ? block.lignes : [];
  return {
    type: "truth_table",
    title,
    headers: colonnes.map((header) => normalizeText(String(header)) ?? ""),
    rows: lignes.map((row) =>
      Array.isArray(row)
        ? row.map((cell) => normalizeText(String(cell)) ?? "")
        : [normalizeText(String(row)) ?? ""],
    ),
  };
}

function blockToBlocks(block: RawBlock): MathsRichBlock[] {
  const title = blockTitle(block);
  const type = block.type ?? "";

  if (Array.isArray(block.colonnes) && Array.isArray(block.lignes)) {
    return [tableBlock(block, title)];
  }

  if (type === "probleme_corrige") {
    const questions = Array.isArray(block.questions_et_corriges)
      ? (block.questions_et_corriges as Record<string, unknown>[])
      : [];
    const solution = questions
      .map(
        (item) =>
          `**${String(item.question ?? "")}**\n\n${String(item.corrige ?? "")}`,
      )
      .join("\n\n");
    return [
      {
        type: "exercise",
        label: "Problème corrigé",
        title: title || undefined,
        statement: normalizeText(typeof block.enonce === "string" ? block.enonce : undefined),
        solution: normalizeText(solution || undefined),
      },
    ];
  }

  const body = genericBody(block);
  const content = normalizeText(body);

  switch (type) {
    case "demonstration":
      return [{ type: "proof", target: title || "Démonstration", content }];
    case "definition":
    case "dipôle":
      return [{ type: "definition", title: title || undefined, content }];
    case "theoreme":
      return [{ type: "theorem", title: title || undefined, content }];
    case "loi":
      return [{ type: "proposition", title: title || undefined, content }];
    case "remarque":
      return [{ type: "remark", title: title || undefined, content }];
    case "exemple_chiffre":
      return [{ type: "example", title: title || undefined, content }];
    case "synthese":
    case "checklist_concours":
      return [{ type: "method", title: title || undefined, content }];
    default:
      return [
        {
          type: "text",
          content: normalizeText(title ? `**${title}**\n\n${body}` : body),
        },
      ];
  }
}

const sections: MathsRichChapterContent["sections"] = source.pages.map((page) => {
  const subsections = (page.contenu ?? []).map((block, index) => ({
    id: `${page.page_number}.${index + 1}`,
    title: blockTitle(block),
    blocks: blockToBlocks(block),
  }));

  const media: MathsRichBlock[] = [];

  for (const illustration of page.illustrations ?? []) {
    if (illustration.svg_diagram) {
      media.push({
        type: "illustration",
        caption: normalizeText(illustration.legende),
        svg: illustration.svg_diagram,
      });
    } else if (illustration.legende) {
      media.push(describedMediaBlock("Illustration", illustration.legende));
    }
  }

  const gifInfo = GIF_BY_PAGE[page.page_number];
  if (gifInfo && page.gif_animation) {
    media.push({
      type: "animation",
      title: normalizeText(page.gif_animation.titre),
      caption: normalizeText(page.gif_animation.description_animation),
      description: page.gif_animation.titre,
      gif: `${GIF_BASE_URL}/${gifInfo.fichier}`,
      width: gifInfo.width,
      height: gifInfo.height,
    });
  }

  if (media.length > 0 && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push(...media);
  }

  if (page.point_methode && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push({
      type: "method",
      title: "Point méthode",
      content: normalizeText(page.point_methode),
    });
  }

  return {
    id: String(page.page_number),
    title: page.titre,
    intro: objectivesIntro(page.objectifs_pedagogiques),
    subsections,
  };
});

export const PHYSIQUE_SIGNAUX_ARQS_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
