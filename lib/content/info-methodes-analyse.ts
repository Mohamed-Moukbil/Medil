import rawContent from "./info-methodes-analyse.json";
import {
  animationBlock,
  bullets,
  codeBlock,
  frameCaption,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Méthodes de programmation et analyse des algorithmes. »
 * (informatique tronc commun 2.1).
 *
 * Le JSON éditorial (`info-methodes-analyse.json`) découpe le cours en
 * 7 chapitres (`resume`, `concepts_cles`, `blocs_code`, illustrations
 * ASCII/données et animations par traces ponctuelles) ; la fiche synthèse
 * de concours forme la partie annexe. Chaque chapitre devient une partie
 * à une sous-partie ; le code Python est conservé verbatim.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  description?: string;
  code?: string;
  complexite_temps?: string;
  complexite_espace?: string;
  trace_ou_sortie?: string;
  points_attention?: string[];
};
type RawIllustration = {
  type?: string;
  titre?: string;
  contenu?: string;
  axes?: Record<string, unknown>;
  valeurs?: Record<string, unknown>[];
};
type RawAnimation = {
  titre?: string;
  description?: string;
  frames?: unknown[];
};
type RawChapitre = {
  titre: string;
  resume?: string;
  concepts_cles?: { terme?: string; definition?: string }[];
  tableau_comparatif_tris?: Record<string, unknown>[];
  blocs_code?: RawCode[];
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
};
type RawChapter = {
  chapitres: RawChapitre[];
  fiche_synthese_concours?: {
    methodologie_type_sujet?: unknown;
    pieges_frequents?: string[];
  };
  objectifs_pedagogiques?: string[];
};

const source = rawContent as unknown as RawChapter;

function truthTable(
  title: string,
  rows: Record<string, unknown>[],
  headerLabels: Record<string, string>,
): MathsRichBlock {
  const keys = Object.keys(rows[0]);
  return {
    type: "truth_table",
    title,
    headers: keys.map(
      (key) =>
        headerLabels[key] ??
        key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
    ),
    rows: rows.map((row) =>
      keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
    ),
  };
}

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normInfo(chapitre.resume) },
  ];

  for (const notion of chapitre.concepts_cles ?? []) {
    blocks.push({
      type: "definition",
      title: normInfo(notion.terme),
      content: normInfo(notion.definition),
    });
  }

  if (chapitre.tableau_comparatif_tris?.length) {
    blocks.push(
      truthTable("Tableau comparatif des tris", chapitre.tableau_comparatif_tris, {
        algorithme: "Algorithme",
        meilleur_cas: "Meilleur cas",
        moyen: "Cas moyen",
        pire_cas: "Pire cas",
        espace_aux: "Espace auxiliaire",
        stable: "Stable",
        en_place: "En place",
      }),
    );
  }

  for (const code of chapitre.blocs_code ?? []) {
    if (code.description) {
      blocks.push({ type: "text", content: normInfo(code.description) });
    }
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    const complexites: Record<string, unknown> = {};
    if (code.complexite_temps) complexites.complexite_temps = code.complexite_temps;
    if (code.complexite_espace) complexites.complexite_espace = code.complexite_espace;
    if (Object.keys(complexites).length) {
      blocks.push({
        type: "method",
        title: "Complexités",
        content: normInfo(labelledDictText(complexites)),
      });
    }
    if (code.trace_ou_sortie) {
      blocks.push({
        type: "remark",
        title: "Trace / sortie",
        content: normInfo(code.trace_ou_sortie),
      });
    }
    if (code.points_attention?.length) {
      blocks.push({
        type: "warning",
        title: "Points d’attention",
        content: normInfo(bullets(code.points_attention)),
      });
    }
  }

  for (const media of chapitre.illustrations ?? []) {
    if (media.type === "donnees_graphique" && media.valeurs?.length) {
      blocks.push(
        truthTable(media.titre ?? "Données", media.valeurs, {}),
      );
    } else if (media.contenu) {
      const block = codeBlock(media.titre, media.contenu, null);
      if (block) blocks.push(block);
    }
  }

  for (const media of chapitre.animations ?? []) {
    blocks.push(
      animationBlock(
        media.titre,
        normInfo(frameCaption(media.frames) ?? media.description),
      ),
    );
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre),
    subsections: [
      {
        id: `${chapitreIndex + 1}.1`,
        title: stripTitleNumber(chapitre.titre),
        blocks: chapitreBlocks(chapitre),
      },
    ],
  }),
);

const fiche = source.fiche_synthese_concours;
if (fiche && (fiche.methodologie_type_sujet || fiche.pieges_frequents?.length)) {
  const partIndex = sections.length + 1;
  const blocks: MathsRichBlock[] = [];
  if (typeof fiche.methodologie_type_sujet === "string") {
    blocks.push({
      type: "method",
      title: "Méthodologie type sujet",
      content: normInfo(fiche.methodologie_type_sujet),
    });
  } else if (Array.isArray(fiche.methodologie_type_sujet)) {
    blocks.push({
      type: "method",
      title: "Méthodologie type sujet",
      content: normInfo(
        bullets(
          fiche.methodologie_type_sujet.filter(
            (item): item is string => typeof item === "string",
          ),
        ),
      ),
    });
  } else if (fiche.methodologie_type_sujet) {
    blocks.push({
      type: "method",
      title: "Méthodologie type sujet",
      content: normInfo(
        labelledDictText(
          fiche.methodologie_type_sujet as Record<string, unknown>,
        ),
      ),
    });
  }
  if (fiche.pieges_frequents?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges fréquents",
      content: normInfo(bullets(fiche.pieges_frequents)),
    });
  }
  if (blocks.length) {
    sections.push({
      id: String(partIndex),
      title: "Fiche synthèse concours",
      subsections: [
        {
          id: `${partIndex}.1`,
          title: "Fiche synthèse concours",
          blocks,
        },
      ],
    });
  }
}

export const INFO_METHODES_ANALYSE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
