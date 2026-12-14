import rawContent from "./physique-particules-chargees.json";
import {
  describedMediaBlock,
  displayFormula,
  normalizeText,
  stripNumbering,
  textBlock,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Mouvement de particules chargées dans des champs électrique
 * et magnétostatique, uniformes et stationnaires ».
 *
 * Le JSON éditorial (`physique-particules-chargees.json`) découpe le
 * cours en 6 chapitres de sections en `contenu_markdown_latex`, avec
 * des illustrations et animations SVG/externalisées rattachées par
 * référence (`illustration_ref`, `animation_ref`) aux registres en
 * tête du fichier. Chaque section devient une sous-partie ; le tableau
 * d’ordres de grandeur devient un tableau, la méthodologie et les
 * exercices corrigés de la dernière section des blocs dédiés, et le
 * `formulaire_synthese` une partie finale (les scripts Manim ne sont
 * pas repris). La référence d’illustration de la section 5.1,
 * incohérente avec le registre dans le JSON source
 * (`fig_5_filtre_wien_spectrometre`), a été corrigée en
 * `fig_5_filtre_wien_bainbridge` dans le JSON copié.
 */

type RawIllustration = {
  id: string;
  titre?: string;
  legende?: string;
  svg?: string;
};

type RawAnimation = {
  id: string;
  titre?: string;
  description?: string;
  svg_anime?: string;
};

type RawExercice = {
  numero?: number | string;
  titre?: string;
  enonce?: string;
  correction?: string;
};

type RawSection = {
  id: string;
  titre: string;
  contenu_markdown_latex?: string;
  illustration_ref?: string;
  animation_ref?: string;
  remarque_importante?: string;
  tableau_ordres_de_grandeur?: Record<string, string>[];
  methodologie_6_etapes?: string[];
  exercices_corriges?: RawExercice[];
};

type RawChapitre = {
  numero: number | string;
  titre: string;
  sections?: RawSection[];
};

type RawChapter = {
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
  chapitres?: RawChapitre[];
  formulaire_synthese?: { concept?: string; formule_latex?: string }[];
};

const source = rawContent as unknown as RawChapter;

const illustrationsById = new Map(
  (source.illustrations ?? []).map((illustration) => [illustration.id, illustration]),
);
const animationsById = new Map(
  (source.animations ?? []).map((animation) => [animation.id, animation]),
);

const TABLE_HEADERS: Record<string, string> = {
  grandeur: "Grandeur",
  valeur: "Valeur",
  contexte: "Contexte",
};

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  if (section.contenu_markdown_latex) {
    blocks.push(textBlock(section.contenu_markdown_latex));
  }

  if (section.tableau_ordres_de_grandeur?.length) {
    const rows = section.tableau_ordres_de_grandeur;
    const keys = Object.keys(rows[0]);
    blocks.push({
      type: "truth_table",
      title: "Ordres de grandeur usuels",
      headers: keys.map((key) => TABLE_HEADERS[key] ?? (normalizeText(key) ?? "")),
      rows: rows.map((row) => keys.map((key) => normalizeText(row[key] ?? "") ?? "")),
    });
  }

  if (section.remarque_importante) {
    blocks.push({
      type: "remark",
      title: "Remarque importante",
      content: normalizeText(section.remarque_importante),
    });
  }

  if (section.illustration_ref) {
    const illustration = illustrationsById.get(section.illustration_ref);
    if (illustration?.svg) {
      blocks.push({
        type: "illustration",
        title: normalizeText(illustration.titre),
        caption: normalizeText(illustration.legende),
        description: illustration.titre,
        svg: illustration.svg,
      });
    } else if (illustration?.titre) {
      blocks.push(describedMediaBlock(illustration.titre, illustration.legende ?? ""));
    }
  }

  if (section.animation_ref) {
    const animation = animationsById.get(section.animation_ref);
    if (animation?.svg_anime) {
      blocks.push({
        type: "animation",
        title: normalizeText(animation.titre),
        caption: normalizeText(animation.description),
        description: animation.titre,
        svg: animation.svg_anime,
      });
    } else if (animation?.titre) {
      blocks.push(describedMediaBlock(animation.titre, animation.description ?? ""));
    }
  }

  if (section.methodologie_6_etapes?.length) {
    blocks.push({
      type: "method",
      title: "Méthodologie MPSI",
      content: normalizeText(section.methodologie_6_etapes.join("\n\n")),
    });
  }

  for (const exercice of section.exercices_corriges ?? []) {
    blocks.push({
      type: "exercise",
      label: "Exercice corrigé",
      number: exercice.numero,
      title: normalizeText(exercice.titre),
      statement: normalizeText(exercice.enonce),
      solution: normalizeText(exercice.correction),
    });
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = (source.chapitres ?? []).map(
  (chapitre) => ({
    id: String(chapitre.numero),
    title: chapitre.titre,
    subsections: (chapitre.sections ?? []).map((section) => ({
      id: section.id,
      title: stripNumbering(section.titre),
      blocks: sectionBlocks(section),
    })),
  }),
);

if (source.formulaire_synthese?.length) {
  const lastNumber = sections.length;
  sections.push({
    id: String(lastNumber + 1),
    title: "Formulaire de synthèse",
    subsections: [
      {
        id: `${lastNumber + 1}.1`,
        title: "Formulaire de synthèse",
        blocks: [
          {
            type: "method",
            title: "Formulaire",
            content: normalizeText(
              source.formulaire_synthese
                .map(
                  (entry) =>
                    `**${entry.concept ?? ""}**\n\n${entry.formule_latex ? displayFormula(entry.formule_latex) : ""}`,
                )
                .join("\n\n"),
            ),
          },
        ],
      },
    ],
  });
}

export const PHYSIQUE_PARTICULES_CHARGEES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
