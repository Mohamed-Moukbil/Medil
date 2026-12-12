import rawContent from "./physique-description-mouvement.json";
import {
  describedMediaBlock,
  displayFormula,
  normalizeText,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Description et paramétrage du mouvement d’un point ».
 *
 * Le JSON éditorial (`physique-description-mouvement.json`) découpe le
 * cours en 15 pages de blocs typés (`definition`, `demonstration`,
 * `formules_cles`, `exemple_resolu`…). Chaque bloc devient une
 * sous-partie. Les illustrations avec `code_svg` sont rendues en SVG
 * inline ; les autres illustrations et les animations (référence externe
 * `media_ref`, aujourd’hui en 404) sont conservées en texte descriptif.
 * Les `pieges_classiques` de chaque page deviennent un bloc d’alerte.
 */

type RawEquation = { nom?: string; latex: string };

type RawBlock = {
  type?: string;
  titre?: string;
  texte?: string;
  equation_latex?: string;
  unite?: string;
  equations?: RawEquation[];
  colonnes?: string[];
  lignes?: string[][];
  enonce?: string;
  solution?: string;
  correction?: string;
  numero?: number | string;
};

type RawPage = {
  page_number: number;
  titre_page: string;
  resume_page?: string;
  contenu?: RawBlock[];
  illustrations?: {
    titre?: string;
    legende?: string;
    code_svg?: string;
  }[];
  animations_gif?: { titre?: string; legende?: string }[];
  pieges_classiques?: string[];
};

type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

function richContent(parts: string[]): string | undefined {
  return normalizeText(parts.filter(Boolean).join("\n\n"));
}

function blockToBlocks(block: RawBlock): MathsRichBlock[] {
  const title = stripNumbering(block.titre ?? "");

  if (block.colonnes && block.lignes) {
    return [
      {
        type: "truth_table",
        title: title || undefined,
        headers: block.colonnes.map((header) => normalizeText(header) ?? ""),
        rows: block.lignes.map((row) => row.map((cell) => normalizeText(cell) ?? "")),
      },
    ];
  }

  switch (block.type) {
    case "definition": {
      const parts = [block.texte ?? ""];
      if (block.equation_latex) parts.push(displayFormula(block.equation_latex));
      if (block.unite) parts.push(`**Unité.** ${block.unite}`);
      return [{ type: "definition", title: title || undefined, content: richContent(parts) }];
    }
    case "demonstration":
      return [
        { type: "proof", target: title || "Démonstration", content: richContent([block.texte ?? ""]) },
      ];
    case "propriete":
      return [{ type: "proposition", title: title || undefined, content: richContent([block.texte ?? ""]) }];
    case "theoreme":
      return [{ type: "theorem", title: title || undefined, content: richContent([block.texte ?? ""]) }];
    case "formules_cles":
    case "formulaire_recapitulatif": {
      const equations = block.equations ?? [];
      return [
        {
          type: "method",
          title: equations.length ? "Formules clés" : title || undefined,
          content: richContent(
            equations.map(
              (equation) =>
                `${equation.nom ? `**${equation.nom}**\n\n` : ""}${displayFormula(equation.latex)}`,
            ),
          ),
        },
      ];
    }
    case "exemple_resolu":
      return [
        {
          type: "example",
          title: title || undefined,
          statement: normalizeText(block.enonce),
          solution: normalizeText(block.solution),
        },
      ];
    case "exercice_corrige":
      return [
        {
          type: "exercise",
          label: "Exercice corrigé",
          number: block.numero,
          title: title || undefined,
          statement: normalizeText(block.enonce),
          solution: normalizeText(block.correction),
        },
      ];
    case "probleme_synthese":
      return [
        {
          type: "exercise",
          label: "Problème de synthèse",
          title: title || undefined,
          statement: normalizeText(block.enonce),
          solution: normalizeText(block.correction),
        },
      ];
    case "methode":
      return [{ type: "method", title: title || undefined, content: richContent([block.texte ?? ""]) }];
    case "remarque_pedagogique":
      return [{ type: "remark", title: title || undefined, content: richContent([block.texte ?? ""]) }];
    default:
      return [
        {
          type: "text",
          content: richContent([title ? `**${title}**` : "", block.texte ?? ""]),
        },
      ];
  }
}

const sections: MathsRichChapterContent["sections"] = source.pages.map((page) => {
  const subsections = (page.contenu ?? []).map((block, index) => ({
    id: `${page.page_number}.${index + 1}`,
    title: stripNumbering(block.titre ?? ""),
    blocks: blockToBlocks(block),
  }));

  const tail: MathsRichBlock[] = [];

  for (const illustration of page.illustrations ?? []) {
    if (illustration.code_svg) {
      tail.push({
        type: "illustration",
        title: normalizeText(illustration.titre),
        caption: normalizeText(illustration.legende),
        description: illustration.titre,
        svg: illustration.code_svg,
      });
    } else if (illustration.titre) {
      tail.push(describedMediaBlock(illustration.titre, illustration.legende ?? ""));
    }
  }

  for (const animation of page.animations_gif ?? []) {
    if (animation.titre) {
      tail.push(describedMediaBlock(animation.titre, animation.legende ?? ""));
    }
  }

  if (page.pieges_classiques?.length) {
    tail.push({
      type: "warning",
      title: "Pièges classiques",
      content: normalizeText(
        page.pieges_classiques.map((piege) => `- ${piege}`).join("\n"),
      ),
    });
  }

  if (tail.length > 0 && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push(...tail);
  }

  return {
    id: String(page.page_number),
    title: page.titre_page,
    intro: normalizeText(page.resume_page),
    subsections,
  };
});

export const PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
