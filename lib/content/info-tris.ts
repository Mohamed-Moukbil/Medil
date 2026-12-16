import rawContent from "./info-tris.json";
import {
  codeBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Tris. » (informatique tronc commun 1.9).
 *
 * Le JSON éditorial (`info-tris.json`) découpe le cours en 7 sections
 * dont le `contenu` mélange principes, animations ASCII, codes Python,
 * preuves et analyses de complexité, plus un tableau comparatif final.
 * Chaque section devient une partie à une sous-partie ; les schémas
 * ASCII et le code Python sont conservés verbatim dans des blocs `code`,
 * le tableau comparatif forme la partie annexe.
 */

type RawSection = {
  titre: string;
  contenu?: Record<string, unknown>;
};
type RawChapter = {
  cours: {
    sections: RawSection[];
    tableau_comparatif_recapitulatif?: Record<string, unknown>[];
  };
};

const source = rawContent as unknown as RawChapter;

function valueBlocks(
  sectionTitle: string,
  key: string,
  value: unknown,
): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  if (typeof value === "string") {
    if (key.includes("code")) {
      const block = codeBlock("Code Python", value);
      return block ? [block] : [];
    }
    if (key.includes("ascii") || key.includes("illustration")) {
      const block = codeBlock(sectionTitle, value, null);
      return block ? [block] : [];
    }
    if (key.includes("theoreme")) {
      return [{ type: "theorem", title: normInfo(sectionTitle), content: normInfo(value) }];
    }
    return [{ type: "text", content: normInfo(value) }];
  }

  if (Array.isArray(value)) {
    const strings = value.filter(
      (item): item is string => typeof item === "string",
    );
    if (strings.length === value.length && strings.length) {
      if (key.includes("ascii") || key.includes("illustration") || key.includes("animation")) {
        const block = codeBlock(sectionTitle, strings.join("\n"), null);
        return block ? [block] : [];
      }
      return [
        {
          type: "text",
          content: normInfo(strings.map((item) => `- ${item}`).join("\n")),
        },
      ];
    }
    for (const item of value) {
      if (item && typeof item === "object") {
        const record = item as Record<string, unknown>;
        const heading =
          (typeof record.nom === "string" && record.nom) ||
          (typeof record.titre === "string" && record.titre) ||
          undefined;
        const body = labelledDictText(
          Object.fromEntries(
            Object.entries(record).filter(([entryKey]) => entryKey !== "nom" && entryKey !== "titre"),
          ),
        );
        blocks.push({
          type: "text",
          content: normInfo(
            heading ? `**${heading}**\n\n${body}` : body,
          ),
        });
      }
    }
    return blocks;
  }

  if (value && typeof value === "object") {
    const text = labelledDictText(value as Record<string, unknown>);
    if (key.includes("preuve")) {
      return [
        {
          type: "proof",
          target: stripTitleNumber(sectionTitle),
          content: normInfo(text),
        },
      ];
    }
    if (key.includes("complexite") || key.includes("analyse")) {
      return [
        { type: "method", title: "Analyse de complexité", content: normInfo(text) },
      ];
    }
    if (key.includes("theoreme")) {
      return [
        { type: "theorem", title: normInfo(sectionTitle), content: normInfo(text) },
      ];
    }
    return [{ type: "text", content: normInfo(text) }];
  }

  return blocks;
}

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  return Object.entries(section.contenu ?? {}).flatMap(([key, value]) =>
    valueBlocks(section.titre, key, value),
  );
}

const sections: MathsRichChapterContent["sections"] = source.cours.sections.map(
  (section, sectionIndex) => ({
    id: String(sectionIndex + 1),
    title: stripTitleNumber(section.titre),
    subsections: [
      {
        id: `${sectionIndex + 1}.1`,
        title: stripTitleNumber(section.titre),
        blocks: sectionBlocks(section),
      },
    ],
  }),
);

if (source.cours.tableau_comparatif_recapitulatif?.length) {
  const rows = source.cours.tableau_comparatif_recapitulatif;
  const keys = Object.keys(rows[0]);
  const headerLabels: Record<string, string> = {
    algorithme: "Algorithme",
    meilleur_cas: "Meilleur cas",
    cas_moyen: "Cas moyen",
    pire_cas: "Pire cas",
    memoire_auxiliaire: "Mémoire auxiliaire",
    en_place: "En place",
    stable: "Stable",
  };
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Tableau comparatif récapitulatif",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Tableau comparatif récapitulatif",
        blocks: [
          {
            type: "truth_table",
            title: "Comparatif des tris",
            headers: keys.map(
              (key) =>
                headerLabels[key] ??
                key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
            ),
            rows: rows.map((row) =>
              keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
            ),
          },
        ],
      },
    ],
  });
}

export const INFO_TRIS_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
