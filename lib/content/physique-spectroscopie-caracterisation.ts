import rawContent from "./physique-spectroscopie-caracterisation.json";
import {
  displayFormula,
  objectivesIntro,
  stripNumbering,
} from "./physique-rich-helpers";
import {
  animationBlock,
  exerciseBlock,
  illustrationBlock,
  norm,
} from "./physique-mpsi-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre PCSI « Techniques spectroscopiques de caractérisation ».
 *
 * Le JSON éditorial (`physique-spectroscopie-caracterisation.json`, source
 * `cours_techniques_spectroscopiques_pcsi.json`) découpe le cours en
 * 5 chapitres de sections (`titre`, `contenu_cours`, `formules_cles?`,
 * `tableaux_donnees?`, `illustrations?`, `animations?`, `simulations?`),
 * chacun suivi d’un exercice d’application ; la synthèse générale
 * (tableau comparatif + formulaire) forme la partie annexe finale. Les
 * simulations HTML5/JS sans SVG sont remplacées par des animations
 * SVG/SMIL générées. Chaque chapitre devient une partie et chaque section
 * une sous-partie, l’exercice formant une sous-partie supplémentaire.
 */

type RawFormule = {
  nom?: string;
  latex?: string;
  variables?: Record<string, string>;
};
type RawTable = {
  titre?: string;
  colonnes?: string[];
  lignes?: string[][];
};
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  legende?: string;
  description_physique?: string;
  description?: string;
  svg_code?: string;
  svg_anime_smil?: string;
};
type RawSection = {
  id?: string;
  numero?: string;
  titre: string;
  contenu_cours?: string;
  formules_cles?: RawFormule[];
  tableaux_donnees?: RawTable[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
  simulations?: RawMedia[];
};
type RawExercise = {
  titre?: string;
  enonce?: string;
  correction_detaillee?: string;
};
type RawChapitre = {
  numero?: number;
  titre: string;
  objectifs_pedagogiques?: string[];
  sections?: RawSection[];
  exercices_application?: RawExercise[];
};
type RawSyntheseRow = Record<string, unknown>;
type RawChapter = {
  chapitres: RawChapitre[];
  synthese_generale?: {
    tableau_comparatif_spectroscopies?: RawSyntheseRow[];
    formulaire_recapitulatif_latex?: { grandeur?: string; formule?: string }[];
  };
};

const source = rawContent as unknown as RawChapter;

const COMPARATIVE_HEADER_LABELS: Record<string, string> = {
  technique: "Technique",
  domaine_spectral: "Domaine spectral",
  phenomene_physique: "Phénomène physique",
  grandeur_mesuree: "Grandeur mesurée",
  information_structurale: "Information structurale",
};

function formulesContent(formules: RawFormule[]): string {
  return formules
    .map((formule) => {
      const parts: string[] = [];
      if (formule.nom) parts.push(`**${formule.nom}**`);
      if (formule.latex) parts.push(displayFormula(formule.latex));
      const variables = Object.entries(formule.variables ?? {});
      if (variables.length) {
        parts.push(
          variables
            .map(([symbole, description]) => `- $${symbole}$ : ${description}`)
            .join("\n"),
        );
      }
      return parts.join("\n\n");
    })
    .join("\n\n");
}

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: norm(section.contenu_cours) },
  ];

  if (section.formules_cles?.length) {
    blocks.push({
      type: "method",
      title: "Formules clés",
      content: norm(formulesContent(section.formules_cles)),
    });
  }

  for (const tableau of section.tableaux_donnees ?? []) {
    if (tableau.colonnes?.length && tableau.lignes?.length) {
      blocks.push({
        type: "truth_table",
        title: norm(tableau.titre),
        headers: tableau.colonnes.map((header) => norm(header) ?? ""),
        rows: tableau.lignes.map((row) =>
          row.map((cell) => norm(cell) ?? ""),
        ),
      });
    }
  }

  for (const media of section.illustrations ?? []) {
    if (media.svg_code) {
      blocks.push(
        illustrationBlock(media.titre ?? media.title, media.legende, media.svg_code),
      );
    }
  }

  for (const media of section.animations ?? []) {
    blocks.push(
      animationBlock(
        media.titre ?? media.title,
        media.description_physique ?? media.description,
        media.svg_anime_smil,
      ),
    );
  }

  for (const media of section.simulations ?? []) {
    blocks.push(
      animationBlock(
        media.titre ?? media.title,
        media.description_physique ?? media.description,
      ),
    );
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

    for (const exercice of chapitre.exercices_application ?? []) {
      subsections.push({
        id: `${chapitreIndex + 1}.${subsections.length + 1}`,
        title: stripNumbering(exercice.titre ?? "Exercice d’application"),
        blocks: [
          exerciseBlock(
            exercice.titre,
            exercice.enonce,
            exercice.correction_detaillee,
            "Exercice corrigé",
          ),
        ],
      });
    }

    return {
      id: String(chapitreIndex + 1),
      title: chapitre.titre,
      intro: objectivesIntro(chapitre.objectifs_pedagogiques),
      subsections,
    };
  },
);

const synthese = source.synthese_generale;
if (synthese?.tableau_comparatif_spectroscopies?.length) {
  const rows = synthese.tableau_comparatif_spectroscopies;
  const keys = Object.keys(rows[0]);
  const partIndex = sections.length + 1;
  const blocks: MathsRichBlock[] = [
    {
      type: "truth_table",
      title: "Tableau comparatif des spectroscopies",
      headers: keys.map(
        (key) =>
          COMPARATIVE_HEADER_LABELS[key] ??
          key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
      ),
      rows: rows.map((row) =>
        keys.map((key) => norm(String(row[key] ?? "")) ?? ""),
      ),
    },
  ];
  if (synthese.formulaire_recapitulatif_latex?.length) {
    blocks.push({
      type: "method",
      title: "Formulaire récapitulatif",
      content: norm(
        synthese.formulaire_recapitulatif_latex
          .map((entry) =>
            [
              entry.grandeur ? `**${entry.grandeur}**` : "",
              entry.formule ? displayFormula(entry.formule) : "",
            ]
              .filter(Boolean)
              .join("\n\n"),
          )
          .join("\n\n"),
      ),
    });
  }
  sections.push({
    id: String(partIndex),
    title: "Synthèse générale",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Tableau comparatif et formulaire",
        blocks,
      },
    ],
  });
}

export const PHYSIQUE_SPECTROSCOPIE_CARACTERISATION_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
