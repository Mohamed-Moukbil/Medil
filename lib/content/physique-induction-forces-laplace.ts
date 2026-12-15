import rawContent from "./physique-induction-forces-laplace.json";
import {
  displayFormula,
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
 * Chapitre parent « Induction et forces de Laplace » (MPSI 1.7).
 *
 * Le JSON éditorial (`physique-induction-forces-laplace.json`) contient
 * 7 chapitres dont les chapitres 1–5 recoupent les sous-chapitres 1.7.1 à
 * 1.7.5 déjà couverts par leurs propres JSON. Seuls les chapitres uniques
 * 6 (méthodologie) et 7 (exercices corrigés) sont repris comme parties ;
 * les 6 illustrations et 4 animations globales orphelines (scripts Manim)
 * sont conservées dans une planche de synthèse finale, les animations
 * étant remplacées par des SVG/SMIL générés. Chaque section devient une
 * sous-partie (`contenu_cours`, `equations_cles`, `demonstration`,
 * `remarques_pedagogiques`).
 */

type RawEquation = { nom?: string; latex?: string };
type RawDemonstration = { titre?: string; etapes?: string[] };
type RawSection = {
  numero?: string;
  titre: string;
  contenu_cours?: string;
  equations_cles?: RawEquation[];
  demonstration?: RawDemonstration;
  remarques_pedagogiques?: string[];
};
type RawMedia = {
  id?: string;
  titre?: string;
  title?: string;
  legende?: string;
  caption?: string;
  description?: string;
  svg_code?: string;
  svg?: string;
};
type RawChapterPart = {
  id?: string;
  numero?: number;
  titre: string;
  resume?: string;
  sections?: RawSection[];
};
type RawChapter = {
  chapitres: RawChapterPart[];
  illustrations?: RawMedia[];
  animations?: RawMedia[];
};

const source = rawContent as unknown as RawChapter;

function equationsContent(equations: RawEquation[] | undefined): string | undefined {
  if (!equations?.length) return undefined;
  return equations
    .map((equation) =>
      [
        equation.nom ? `**${equation.nom}**` : "",
        equation.latex ? displayFormula(equation.latex) : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
    )
    .join("\n\n");
}

function sectionBlocks(
  section: RawSection,
  isExerciseChapter: boolean,
): MathsRichBlock[] {
  const equations = equationsContent(section.equations_cles);

  if (isExerciseChapter) {
    const solution = [
      (section.demonstration?.etapes ?? []).join("\n\n"),
      equations ?? "",
    ]
      .filter(Boolean)
      .join("\n\n");
    return [
      exerciseBlock(
        section.titre,
        section.contenu_cours,
        solution || undefined,
        "Exercice corrigé",
      ),
    ];
  }

  const blocks: MathsRichBlock[] = [
    { type: "text", content: norm(section.contenu_cours) },
  ];
  if (equations) {
    blocks.push({
      type: "method",
      title: "Équations clés",
      content: norm(equations),
    });
  }
  if (section.demonstration) {
    blocks.push({
      type: "proof",
      target: section.demonstration.titre || "Démonstration",
      content: norm((section.demonstration.etapes ?? []).join("\n\n")),
    });
  }
  if (section.remarques_pedagogiques?.length) {
    blocks.push({
      type: "remark",
      title: "Remarques pédagogiques",
      content: norm(
        section.remarques_pedagogiques
          .map((remarque) => `- ${remarque}`)
          .join("\n"),
      ),
    });
  }
  return blocks;
}

const uniqueChapters = source.chapitres.filter(
  (chapitre) => (chapitre.numero ?? 0) >= 6,
);

const sections: MathsRichChapterContent["sections"] = uniqueChapters.map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: chapitre.titre,
    intro: norm(chapitre.resume),
    subsections: (chapitre.sections ?? []).map((section, index) => ({
      id: `${chapitreIndex + 1}.${index + 1}`,
      title: stripNumbering(section.titre),
      blocks: sectionBlocks(section, chapitre.numero === 7),
    })),
  }),
);

const plancheBlocks: MathsRichBlock[] = [
  ...(source.illustrations ?? [])
    .filter((media) => media.svg_code ?? media.svg)
    .map((media) =>
      illustrationBlock(
        media.titre ?? media.title,
        media.legende ?? media.caption,
        media.svg_code ?? media.svg,
      ),
    ),
  ...(source.animations ?? []).map((media) =>
    animationBlock(media.titre ?? media.title, media.description),
  ),
];

if (plancheBlocks.length > 0) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Planche de synthèse — illustrations et animations",
    intro: norm(
      "Illustrations et animations du cours complet « Induction et forces de Laplace », rattachées ici pour ne pas les perdre : les chapitres correspondants sont détaillés dans les sous-chapitres 1.7.1 à 1.7.5.",
    ),
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Illustrations et animations",
        blocks: plancheBlocks,
      },
    ],
  });
}

export const PHYSIQUE_INDUCTION_FORCES_LAPLACE_CONTENT: MathsRichChapterContent =
  {
    introduction: "",
    sections,
  };
