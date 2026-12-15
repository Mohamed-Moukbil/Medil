import rawContent from "./physique-champ-central-conservatif.json";
import { stripNumbering } from "./physique-rich-helpers";
import {
  animationBlock,
  exerciseBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Mouvements dans un champ de force centrale conservatif »
 * (MPSI 2.6).
 *
 * Le JSON éditorial (`physique-champ-central-conservatif.json`) découpe le
 * cours en 6 chapitres de sections à champs LaTeX nommés
 * (`contenu_latex`, `theoreme_latex`, `demonstration_latex`,
 * `exemples_fondamentaux`, `tableau_classification_coniques`…), avec
 * 5 illustrations SVG et 3 animations HTML/JS sans SVG. Chaque chapitre
 * devient une partie ; les animations sont remplacées par des animations
 * SVG/SMIL générées. Les exercices classiques MPSI et le formulaire de
 * synthèse forment les deux parties annexes finales.
 */

type RawSection = {
  id?: string;
  titre: string;
  contenu_latex?: string;
  theoreme_latex?: string;
  demonstration_latex?: string;
  demonstration_3e_loi_kepler_latex?: string;
  consequences_geometriques_latex?: string;
  exemples_fondamentaux?: { nom?: string; description_latex?: string }[];
  tableau_classification_coniques?: Record<string, unknown>[];
};
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  description?: string;
  caption?: string;
  svg?: string;
};
type RawChapterPart = {
  numero?: number;
  titre: string;
  sections?: RawSection[];
  illustrations_svg?: RawMedia[];
  animations?: RawMedia[];
};
type RawExercise = {
  numero?: number;
  titre?: string;
  enonce_latex?: string;
  solution_detaillee_latex?: string;
};
type RawChapter = {
  chapitres: RawChapterPart[];
  exercices_classiques_mpsi?: RawExercise[];
  formulaire_synthese_mpsi?: Record<string, string>;
};

const source = rawContent as unknown as RawChapter;

const CONIC_HEADER_LABELS: Record<string, string> = {
  nature_conique: "Nature conique",
  excentricite: "Excentricité",
  rayon_minimum: "Rayon minimum",
  rayon_maximum: "Rayon maximum",
  energie_mecanique: "Énergie mécanique",
};

const FORMULA_LABELS: Record<string, string> = {
  cinematique_polaire: "Cinématique polaire",
  integrales_premieres: "Intégrales premières",
  energie_potentielle_effective: "Énergie potentielle effective",
  formules_de_binet: "Formules de Binet",
  trajectoire_newtonienne: "Trajectoire newtonienne",
  lois_kepler_et_energie: "Lois de Kepler et énergie",
  deux_corps: "Problème à deux corps",
};

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  if (section.theoreme_latex) {
    blocks.push({
      type: "theorem",
      content: norm(section.theoreme_latex),
    });
  }
  if (section.contenu_latex) {
    blocks.push({ type: "text", content: norm(section.contenu_latex) });
  }
  if (section.demonstration_latex) {
    blocks.push({
      type: "proof",
      target: stripNumbering(section.titre),
      content: norm(section.demonstration_latex),
    });
  }
  if (section.demonstration_3e_loi_kepler_latex) {
    blocks.push({
      type: "proof",
      target: "Démonstration de la troisième loi de Kepler",
      content: norm(section.demonstration_3e_loi_kepler_latex),
    });
  }
  if (section.consequences_geometriques_latex) {
    blocks.push({
      type: "text",
      content: norm(section.consequences_geometriques_latex),
    });
  }

  for (const exemple of section.exemples_fondamentaux ?? []) {
    blocks.push({
      type: "example",
      title: norm(exemple.nom),
      content: norm(exemple.description_latex),
    });
  }

  if (section.tableau_classification_coniques?.length) {
    const rows = section.tableau_classification_coniques;
    const keys = Object.keys(rows[0]);
    blocks.push({
      type: "truth_table",
      title: "Classification des coniques",
      headers: keys.map((key) => CONIC_HEADER_LABELS[key] ?? key),
      rows: rows.map((row) =>
        keys.map((key) => norm(String(row[key] ?? "")) ?? ""),
      ),
    });
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapitre, chapitreIndex) => {
    const subsections = (chapitre.sections ?? []).map((section, index) => ({
      id: `${chapitreIndex + 1}.${index + 1}`,
      title: stripNumbering(section.titre),
      blocks: sectionBlocks(section),
    }));

    const tail: MathsRichBlock[] = [
      ...(chapitre.illustrations_svg ?? [])
        .filter((media) => media.svg)
        .map((media) =>
          illustrationBlock(media.titre ?? media.title, media.caption ?? media.description, media.svg),
        ),
      ...(chapitre.animations ?? []).map((media) =>
        animationBlock(media.titre ?? media.title, media.description),
      ),
    ];
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(chapitreIndex + 1),
      title: chapitre.titre,
      subsections,
    };
  },
);

if (source.exercices_classiques_mpsi?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Exercices classiques MPSI",
    subsections: source.exercices_classiques_mpsi.map((exercice, index) => ({
      id: `${partIndex}.${index + 1}`,
      title: stripNumbering(exercice.titre ?? `Exercice ${index + 1}`),
      blocks: [
        exerciseBlock(
          exercice.titre,
          exercice.enonce_latex,
          exercice.solution_detaillee_latex,
          "Exercice corrigé",
        ),
      ],
    })),
  });
}

if (source.formulaire_synthese_mpsi) {
  const entries = Object.entries(source.formulaire_synthese_mpsi);
  if (entries.length > 0) {
    const partIndex = sections.length + 1;
    sections.push({
      id: String(partIndex),
      title: "Formulaire de synthèse",
      subsections: [
        {
          id: `${partIndex}.1`,
          title: "Formulaire de synthèse",
          blocks: [
            {
              type: "truth_table",
              title: "Formulaire",
              headers: ["Rubrique", "Formule"],
              rows: entries.map(([key, formule]) => [
                FORMULA_LABELS[key] ??
                  key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
                norm(formule) ?? "",
              ]),
            },
          ],
        },
      ],
    });
  }
}

export const PHYSIQUE_CHAMP_CENTRAL_CONSERVATIF_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
