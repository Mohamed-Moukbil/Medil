import rawContent from "./physique-approche-energetique.json";
import {
  describedMediaBlock,
  normalizeText,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Approche énergétique du mouvement d’un point matériel ».
 *
 * Le JSON éditorial (`physique-approche-energetique.json`) découpe le
 * cours en 5 chapitres de 3 sections, chacune en blocs typés
 * (`definition`, `theoreme`, `demonstration`, `illustration`,
 * `animation`, `exercice_corrige`…). Chaque section devient une
 * sous-partie ; les blocs texte sans type riche dédié sont rendus en
 * texte titré. Les illustrations et animations SVG inline sont
 * conservées (les scripts Manim ne sont pas repris).
 */

type RawBloc = {
  type?: string;
  titre?: string;
  contenu_latex?: string;
  enonce_latex?: string;
  solution_latex?: string;
  legende?: string;
  svg_code?: string;
  svg_animated?: string;
  description?: string;
};

type RawSection = {
  id?: string;
  titre: string;
  blocs?: RawBloc[];
};

type RawChapitre = {
  numero: number | string;
  titre: string;
  pages?: string;
  sections?: RawSection[];
};

type RawChapter = { chapitres: RawChapitre[] };

const source = rawContent as unknown as RawChapter;

function textContent(block: RawBloc): string | undefined {
  return normalizeText(block.contenu_latex);
}

function titledText(block: RawBloc, title: string): MathsRichBlock {
  const body = block.contenu_latex ?? "";
  return {
    type: "text",
    content: normalizeText(title ? `**${title}**\n\n${body}` : body),
  };
}

function blockToBlocks(block: RawBloc): MathsRichBlock[] {
  const title = stripNumbering(block.titre ?? "");

  if (block.type === "illustration") {
    return block.svg_code
      ? [
          {
            type: "illustration",
            title: normalizeText(title),
            caption: normalizeText(block.legende),
            description: title,
            svg: block.svg_code,
          },
        ]
      : [describedMediaBlock(title, block.legende ?? "")];
  }

  if (block.type === "animation") {
    return block.svg_animated
      ? [
          {
            type: "animation",
            title: normalizeText(title),
            caption: normalizeText(block.description),
            description: title,
            svg: block.svg_animated,
          },
        ]
      : [describedMediaBlock(title, block.description ?? "")];
  }

  if (block.type === "exercice_corrige") {
    return [
      {
        type: "exercise",
        label: "Exercice corrigé",
        title: title || undefined,
        statement: normalizeText(block.enonce_latex),
        solution: normalizeText(block.solution_latex),
      },
    ];
  }

  switch (block.type) {
    case "definition":
      return [{ type: "definition", title: title || undefined, content: textContent(block) }];
    case "theoreme":
      return [{ type: "theorem", title: title || undefined, content: textContent(block) }];
    case "demonstration":
      return [
        { type: "proof", target: title || "Démonstration", content: textContent(block) },
      ];
    case "exemple_resolu":
      return [{ type: "example", title: title || undefined, content: textContent(block) }];
    case "methode":
    case "synthese":
    case "formulaire":
      return [{ type: "method", title: title || undefined, content: textContent(block) }];
    case "remarque_piege":
      return [{ type: "warning", title: title || undefined, content: textContent(block) }];
    default:
      return [titledText(block, title)];
  }
}

const sections: MathsRichChapterContent["sections"] = source.chapitres.map((chapitre) => ({
  id: String(chapitre.numero),
  title: chapitre.titre,
  subsections: (chapitre.sections ?? []).map((section) => ({
    id: section.id ?? stripNumbering(section.titre),
    title: stripNumbering(section.titre),
    blocks: (section.blocs ?? []).flatMap(blockToBlocks),
  })),
}));

export const PHYSIQUE_APPROCHE_ENERGETIQUE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
