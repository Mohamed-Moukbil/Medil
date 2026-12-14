import rawContent from "./physique-description-systeme.json";
import {
  describedMediaBlock,
  normalizeText,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Description d’un système et de son évolution vers un état final ».
 *
 * Le JSON éditorial (`physique-description-systeme.json`) découpe le
 * cours en 7 chapitres de sections à items typés (`definition`,
 * `demonstration` en étapes, `tableau`, `liste`, `exercice`…). Chaque
 * item devient un bloc de sa sous-partie ; les illustrations et
 * animations SVG du chapitre sont rattachées à sa dernière
 * sous-partie.
 */

type RawItem = {
  type?: string;
  titre?: string;
  texte?: string;
  items?: string[];
  etapes?: string[];
  colonnes?: string[];
  lignes?: string[][];
  numero?: number | string;
  enonce?: string;
  correction?: string[] | string;
};

type RawSection = {
  titre: string;
  contenu?: RawItem[];
};

type RawChapitre = {
  titre: string;
  introduction?: string;
  sections?: RawSection[];
  illustrations?: { titre?: string; legende?: string; svg_code?: string }[];
  animations?: { titre?: string; description?: string; animated_svg?: string }[];
};

type RawChapter = { chapitres: RawChapitre[] };

const source = rawContent as unknown as RawChapter;

function joinParts(parts: (string | undefined)[]): string | undefined {
  return normalizeText(parts.filter(Boolean).join("\n\n"));
}

function itemToBlocks(item: RawItem): MathsRichBlock[] {
  const title = stripNumbering(item.titre ?? "");

  if (item.type === "tableau" && item.colonnes && item.lignes) {
    return [
      {
        type: "truth_table",
        title: title || undefined,
        headers: item.colonnes.map((header) => normalizeText(header) ?? ""),
        rows: item.lignes.map((row) =>
          row.map((cell) => normalizeText(cell) ?? ""),
        ),
      },
    ];
  }

  if (item.type === "exercice") {
    const solution = Array.isArray(item.correction)
      ? item.correction.join("\n\n")
      : item.correction;
    return [
      {
        type: "exercise",
        label: "Exercice",
        number: item.numero,
        title: title || undefined,
        statement: normalizeText(item.enonce),
        solution: normalizeText(solution),
      },
    ];
  }

  if (item.type === "demonstration") {
    const body = item.etapes?.length
      ? item.etapes.map((etape, index) => `${index + 1}. ${etape}`).join("\n\n")
      : item.texte ?? "";
    return [
      {
        type: "proof",
        target: title || "Démonstration",
        content: normalizeText(body),
      },
    ];
  }

  if (item.type === "liste" && item.items?.length) {
    return [
      {
        type: "text",
        content: normalizeText(
          [
            title ? `**${title}**` : "",
            item.items.map((entry) => `- ${entry}`).join("\n"),
          ]
            .filter(Boolean)
            .join("\n\n"),
        ),
      },
    ];
  }

  const content = joinParts([item.texte]);

  switch (item.type) {
    case "definition":
      return [{ type: "definition", title: title || undefined, content }];
    case "proposition":
      return [{ type: "proposition", title: title || undefined, content }];
    case "theoreme":
      return [{ type: "theorem", title: title || undefined, content }];
    case "remarque":
      return [{ type: "remark", title: title || undefined, content }];
    case "attention":
      return [{ type: "warning", title: title || undefined, content }];
    case "exemple":
      return [{ type: "example", title: title || undefined, content }];
    default:
      return [
        {
          type: "text",
          content: normalizeText(title ? `**${title}**\n\n${item.texte ?? ""}` : item.texte),
        },
      ];
  }
}

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapitre, chapitreIndex) => {
    const subsections = (chapitre.sections ?? []).map((section, sectionIndex) => ({
      id: `${chapitreIndex + 1}.${sectionIndex + 1}`,
      title: stripNumbering(section.titre),
      blocks: (section.contenu ?? []).flatMap(itemToBlocks),
    }));

    const tail: MathsRichBlock[] = [];

    for (const illustration of chapitre.illustrations ?? []) {
      if (illustration.svg_code) {
        tail.push({
          type: "illustration",
          title: normalizeText(illustration.titre),
          caption: normalizeText(illustration.legende),
          description: illustration.titre,
          svg: illustration.svg_code,
        });
      } else if (illustration.titre) {
        tail.push(describedMediaBlock(illustration.titre, illustration.legende ?? ""));
      }
    }

    for (const animation of chapitre.animations ?? []) {
      if (animation.animated_svg) {
        tail.push({
          type: "animation",
          title: normalizeText(animation.titre),
          caption: normalizeText(animation.description),
          description: animation.titre,
          svg: animation.animated_svg,
        });
      } else if (animation.titre) {
        tail.push(describedMediaBlock(animation.titre, animation.description ?? ""));
      }
    }

    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(chapitreIndex + 1),
      title: chapitre.titre,
      intro: normalizeText(chapitre.introduction),
      subsections,
    };
  },
);

export const PHYSIQUE_DESCRIPTION_SYSTEME_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
