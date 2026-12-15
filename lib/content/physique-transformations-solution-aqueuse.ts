import rawContent from "./physique-transformations-solution-aqueuse.json";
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
 * Chapitre parent « Transformations chimiques en solution aqueuse »
 * (MPSI 4.4).
 *
 * Le JSON éditorial (`physique-transformations-solution-aqueuse.json`)
 * contient 7 chapitres dont les chapitres 2 (acide-base), 3
 * (précipitation) et 5 (oxydoréduction) recoupent les sous-chapitres
 * 4.4.1 et 4.4.2 déjà couverts par leurs propres JSON. Seuls les chapitres
 * uniques 1 (thermodynamique des équilibres), 4 (complexation),
 * 6 (diagrammes potentiel-pH) et 7 (titrages) sont repris comme parties ;
 * les médias des chapitres écartés sont conservés dans une planche finale.
 * Les exercices corrigés type concours et le formulaire récapitulatif
 * forment les parties annexes. Chaque section devient une sous-partie
 * (`contenu`, `formules_cles`, `remarques_methodologiques`,
 * `exemple_application`).
 */

type RawSection = {
  id?: string;
  titre: string;
  contenu?: string;
  formules_cles?: string[];
  remarques_methodologiques?: string[];
  exemple_application?: { enonce?: string; resolution_detaillee?: string };
};
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  legende?: string;
  caption?: string;
  description?: string;
  svg?: string;
  svg_anime?: string;
};
type RawChapterPart = {
  numero?: number;
  titre: string;
  objectifs_pedagogiques?: string[];
  synthese_chapitre?: string;
  sections?: RawSection[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};
type RawExercise = {
  numero?: number;
  titre?: string;
  enonce?: string;
  correction_detaillee?: string;
};
type RawFormula = { grandeur?: string; formule?: string; domaine?: string };
type RawChapter = {
  chapitres: RawChapterPart[];
  exercices_corriges_concours?: RawExercise[];
  formulaire_recapitulatif?: RawFormula[];
};

const source = rawContent as unknown as RawChapter;

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: norm(section.contenu) },
  ];

  if (section.formules_cles?.length) {
    blocks.push({
      type: "method",
      title: "Formules clés",
      content: norm(section.formules_cles.map(displayFormula).join("\n\n")),
    });
  }

  if (section.remarques_methodologiques?.length) {
    blocks.push({
      type: "remark",
      title: "Remarques méthodologiques",
      content: norm(
        section.remarques_methodologiques
          .map((remarque) => `- ${remarque}`)
          .join("\n"),
      ),
    });
  }

  if (section.exemple_application?.enonce) {
    blocks.push({
      type: "example",
      title: "Exemple d’application",
      statement: norm(section.exemple_application.enonce),
      solution: norm(section.exemple_application.resolution_detaillee),
    });
  }

  return blocks;
}

function chapterMedia(chapitre: RawChapterPart): MathsRichBlock[] {
  return [
    ...(chapitre.illustrations ?? [])
      .filter((media) => media.svg)
      .map((media) =>
        illustrationBlock(
          media.titre ?? media.title,
          media.legende ?? media.caption,
          media.svg,
        ),
      ),
    ...(chapitre.animations ?? []).map((media) =>
      animationBlock(
        media.titre ?? media.title,
        media.description,
        media.svg_anime ?? media.svg,
      ),
    ),
  ];
}

const KEPT_NUMEROS = new Set([1, 4, 6, 7]);
const keptChapters = source.chapitres.filter((chapitre) =>
  KEPT_NUMEROS.has(chapitre.numero ?? -1),
);
const discardedChapters = source.chapitres.filter(
  (chapitre) => !KEPT_NUMEROS.has(chapitre.numero ?? -1),
);

const sections: MathsRichChapterContent["sections"] = keptChapters.map(
  (chapitre, chapitreIndex) => {
    const subsections = (chapitre.sections ?? []).map((section, index) => ({
      id: `${chapitreIndex + 1}.${index + 1}`,
      title: stripNumbering(section.titre),
      blocks: sectionBlocks(section),
    }));

    const tail = chapterMedia(chapitre);
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(chapitreIndex + 1),
      title: chapitre.titre,
      intro: objectivesIntro(
        chapitre.objectifs_pedagogiques,
        chapitre.synthese_chapitre,
      ),
      subsections,
    };
  },
);

if (source.exercices_corriges_concours?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Exercices corrigés type concours",
    subsections: source.exercices_corriges_concours.map((exercice, index) => ({
      id: `${partIndex}.${index + 1}`,
      title: stripNumbering(exercice.titre ?? `Exercice ${index + 1}`),
      blocks: [
        exerciseBlock(
          exercice.titre,
          exercice.enonce,
          exercice.correction_detaillee,
          "Exercice corrigé",
        ),
      ],
    })),
  });
}

if (source.formulaire_recapitulatif?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Formulaire récapitulatif",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Formulaire récapitulatif",
        blocks: [
          {
            type: "truth_table",
            title: "Formulaire",
            headers: ["Grandeur", "Formule", "Domaine"],
            rows: source.formulaire_recapitulatif.map((entry) => [
              norm(entry.grandeur) ?? "",
              norm(entry.formule ? `$${entry.formule}$` : "") ?? "",
              norm(entry.domaine) ?? "",
            ]),
          },
        ],
      },
    ],
  });
}

const plancheIllustrations: MathsRichBlock[] = [];
const plancheAnimations: MathsRichBlock[] = [];
for (const chapitre of discardedChapters) {
  for (const media of chapitreMedia(chapitre)) {
    if (media.type === "illustration") plancheIllustrations.push(media);
    else plancheAnimations.push(media);
  }
}

if (plancheIllustrations.length > 0 || plancheAnimations.length > 0) {
  const partIndex = sections.length + 1;
  const subsections: MathsRichChapterContent["sections"][number]["subsections"] =
    [];
  if (plancheIllustrations.length > 0) {
    subsections.push({
      id: `${partIndex}.${subsections.length + 1}`,
      title: "Illustrations des chapitres détaillés en 4.4.1 et 4.4.2",
      blocks: plancheIllustrations,
    });
  }
  if (plancheAnimations.length > 0) {
    subsections.push({
      id: `${partIndex}.${subsections.length + 1}`,
      title: "Animations des chapitres détaillés en 4.4.1 et 4.4.2",
      blocks: plancheAnimations,
    });
  }
  sections.push({
    id: String(partIndex),
    title: "Planche de synthèse — chapitres détaillés en 4.4.1 et 4.4.2",
    subsections,
  });
}

export const PHYSIQUE_TRANSFORMATIONS_SOLUTION_AQUEUSE_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
