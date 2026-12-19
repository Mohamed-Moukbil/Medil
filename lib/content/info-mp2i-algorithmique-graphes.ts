import rawContent from "./info-mp2i-algorithmique-graphes.json";
import {
  animationBlock,
  codeBlock,
  frameCaption,
  illustrationBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Algorithmique des graphes. » (informatique MP2I 4.5).
 *
 * Le JSON éditorial (`info-mp2i-algorithmique-graphes.json`) découpe le cours
 * en 10 chapitres (objectifs, notions clés, complexités, illustrations ASCII
 * et SVG, animation par trames, blocs de code C/OCaml) ; le tableau de
 * complexités et les pièges de concours forment la partie annexe. Chaque
 * chapitre devient une partie à une sous-partie ; le code est conservé
 * verbatim dans des blocs `code`.
 */

type RawIllustration = { type?: string; titre?: string; contenu?: string };
type RawCode = {
  titre?: string;
  langage?: string;
  code?: string;
  complexite_temps?: string;
  complexite_espace?: string;
};
type RawChapitre = {
  titre?: string;
  objectifs?: string[];
  notions_cles?: { nom?: string; definition?: string }[];
  complexites?: { variante?: string; temps?: string; espace?: string }[];
  illustrations?: RawIllustration[];
  animation?: { titre?: string; frames?: unknown[] };
  blocs_de_code?: RawCode[];
};
type RawChapter = {
  metadata?: { titre?: string };
  chapitres?: RawChapitre[];
  annexe_complexites?: Record<string, unknown>[];
  annexe_pieges_concours?: string[];
};

const source = rawContent as unknown as RawChapter;

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  for (const notion of chapitre.notions_cles ?? []) {
    blocks.push({
      type: "definition",
      title: notion.nom,
      content: normInfo(notion.definition),
    });
  }
  if (chapitre.complexites?.length)
    blocks.push({
      type: "truth_table",
      title: "Complexités",
      headers: ["Variante", "Temps", "Espace"],
      rows: chapitre.complexites.map((row) => [
        normInfo(row.variante ?? "") ?? "",
        normInfo(row.temps ?? "") ?? "",
        normInfo(row.espace ?? "") ?? "",
      ]),
    });

  for (const ill of chapitre.illustrations ?? []) {
    if (!ill.contenu) continue;
    if (ill.type === "svg") {
      blocks.push(
        ill.contenu.includes("<animate")
          ? animationBlock(ill.titre, undefined, ill.contenu)
          : illustrationBlock(ill.titre, undefined, ill.contenu),
      );
    } else {
      const ascii = codeBlock(ill.titre ?? "Schéma", ill.contenu, null);
      if (ascii) blocks.push(ascii);
    }
  }
  if (chapitre.animation) {
    blocks.push(
      animationBlock(
        chapitre.animation.titre,
        normInfo(frameCaption(chapitre.animation.frames)),
      ),
    );
  }

  for (const code of chapitre.blocs_de_code ?? []) {
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    const meta: string[] = [];
    if (code.complexite_temps)
      meta.push(`**Complexité temporelle.** ${code.complexite_temps}`);
    if (code.complexite_espace)
      meta.push(`**Complexité spatiale.** ${code.complexite_espace}`);
    if (meta.length) blocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  }
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = (source.chapitres ?? []).map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre ?? `Chapitre ${chapitreIndex + 1}`),
    intro: normInfo(
      chapitre.objectifs?.length
        ? `**Objectifs.**\n\n${chapitre.objectifs.map((item) => `- ${item}`).join("\n")}`
        : undefined,
    ),
    subsections: [
      {
        id: `${chapitreIndex + 1}.1`,
        title: stripTitleNumber(chapitre.titre ?? ""),
        blocks: chapitreBlocks(chapitre),
      },
    ],
  }),
);

const annexBlocks: MathsRichBlock[] = [];
if (source.annexe_complexites?.length) {
  const rows = source.annexe_complexites;
  const keys = Object.keys(rows[0]);
  const labels: Record<string, string> = {
    algorithme: "Algorithme",
    programme: "Programme",
    hypothese: "Hypothèse",
    temps_listes: "Temps (listes)",
    temps_matrice: "Temps (matrice)",
    espace: "Espace",
  };
  annexBlocks.push({
    type: "truth_table",
    title: "Complexités des algorithmes de graphes",
    headers: keys.map(
      (key) =>
        labels[key] ??
        key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
    ),
    rows: rows.map((row) =>
      keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
    ),
  });
}
if (source.annexe_pieges_concours?.length)
  annexBlocks.push({
    type: "warning",
    title: "Pièges de concours",
    items: source.annexe_pieges_concours.map((item) => normInfo(item) ?? item),
  });
if (annexBlocks.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexe : complexités et pièges",
    subsections: [
      { id: `${partIndex}.1`, title: "Complexités et pièges de concours", blocks: annexBlocks },
    ],
  });
}

export const INFO_MP2I_ALGORITHMIQUE_GRAPHES_CONTENT: MathsRichChapterContent = {
  introduction: normInfo(source.metadata?.titre) ?? "",
  sections,
};
