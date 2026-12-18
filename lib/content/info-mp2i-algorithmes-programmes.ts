import rawContent from "./info-mp2i-algorithmes-programmes.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  frameCaption,
  illustrationBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import { displayFormula } from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Algorithmes et programmes. » (informatique MP2I 1.1).
 *
 * Le JSON éditorial (`info-mp2i-algorithmes-programmes.json`) découpe le
 * cours en 8 modules, chacun avec une section (explication, points clés,
 * formules LaTeX, pièges, blocs de code C11/OCaml, illustration SVG animée
 * et animation pas à pas) et un exercice corrigé ; les annexes (tableaux
 * comparatifs, guide de choix et quiz) forment la partie annexe. Chaque
 * module devient une partie à une sous-partie ; le code C/OCaml est
 * conservé verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  objectif?: string;
  code?: string;
  sortie_attendue?: string;
  complexite_temps?: string;
  complexite_espace?: string;
  invariant_ou_preuve?: string;
};
type RawSection = {
  titre?: string;
  explication_cours?: string;
  points_cles?: string[];
  formules_latex?: string[];
  pieges_classiques?: string[];
  blocs_de_code?: RawCode[];
  illustration?: { titre?: string; description?: string; svg?: string };
  animation?: { titre?: string; etapes?: unknown[] };
};
type RawExercice = {
  id?: string;
  enonce?: string;
  indice?: string;
  solution_c?: string;
  solution_ocaml?: string;
  solution_texte?: string;
  sortie_solution_c?: string;
  animation_verification?: unknown[];
};
type RawModule = {
  titre?: string;
  resume?: string;
  objectifs_pedagogiques?: string[];
  prerequis?: string[];
  sections?: RawSection[];
  exercices_corriges?: RawExercice[];
};
type RawRow = Record<string, unknown>;
type RawChapter = {
  metadata?: { titre?: string };
  modules?: RawModule[];
  annexes?: {
    tableau_comparatif_tris?: RawRow[];
    memento_c_vs_ocaml?: RawRow[];
    guide_choix_paradigme?: RawRow[];
    quiz_auto_evaluation?: {
      question?: string;
      choix?: string[];
      reponse_index?: number;
      explication?: string;
    }[];
  };
};

const source = rawContent as unknown as RawChapter;

function bulletsText(title: string, items: string[] | undefined): MathsRichBlock[] {
  if (!items?.length) return [];
  return [
    {
      type: "text",
      content: normInfo(
        `**${title}**\n\n${items.map((item) => `- ${item}`).join("\n")}`,
      ),
    },
  ];
}

function codeBlocks(blocks: RawCode[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const code of blocks ?? []) {
    if (code.objectif) out.push({ type: "text", content: normInfo(code.objectif) });
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) out.push(block);
    const meta: string[] = [];
    if (code.sortie_attendue)
      meta.push(`**Sortie attendue.** ${code.sortie_attendue}`);
    if (code.complexite_temps)
      meta.push(`**Complexité temporelle.** ${code.complexite_temps}`);
    if (code.complexite_espace)
      meta.push(`**Complexité spatiale.** ${code.complexite_espace}`);
    if (code.invariant_ou_preuve)
      meta.push(`**Invariant / preuve.** ${code.invariant_ou_preuve}`);
    if (meta.length) out.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  }
  return out;
}

function mediaBlocks(section: RawSection): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  const ill = section.illustration;
  if (ill?.svg) {
    out.push(
      ill.svg.includes("<animate")
        ? animationBlock(ill.titre, ill.description, ill.svg)
        : illustrationBlock(ill.titre, ill.description, ill.svg),
    );
  }
  const anim = section.animation;
  if (anim) {
    out.push(
      animationBlock(anim.titre, normInfo(frameCaption(anim.etapes))),
    );
  }
  return out;
}

function exerciseBlocks(exercices: RawExercice[] | undefined): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const exo of exercices ?? []) {
    const statement = [exo.enonce, exo.indice ? `**Indice.** ${exo.indice}` : ""]
      .filter(Boolean)
      .join("\n\n");
    out.push(
      exerciseBlock(undefined, statement || undefined, exo.solution_texte, "Exercice corrigé"),
    );
    const solC = codeBlock("Solution C11", exo.solution_c, "c");
    if (solC) out.push(solC);
    const solOcaml = codeBlock("Solution OCaml", exo.solution_ocaml, "ocaml");
    if (solOcaml) out.push(solOcaml);
    if (exo.sortie_solution_c)
      out.push({ type: "text", content: normInfo(`**Sortie.** ${exo.sortie_solution_c}`) });
    if (exo.animation_verification?.length)
      out.push(
        animationBlock(
          "Trace de vérification",
          normInfo(frameCaption(exo.animation_verification)),
        ),
      );
  }
  return out;
}

function sectionBlocks(module: RawModule, section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  if (section.explication_cours)
    blocks.push({ type: "text", content: normInfo(section.explication_cours) });
  blocks.push(...bulletsText("Points clés", section.points_cles));
  if (section.formules_latex?.length) {
    blocks.push({
      type: "method",
      title: "Formules",
      content: normInfo(section.formules_latex.map(displayFormula).join("\n\n")),
    });
  }
  blocks.push(...codeBlocks(section.blocs_de_code));
  blocks.push(...mediaBlocks(section));
  if (section.pieges_classiques?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges classiques",
      items: section.pieges_classiques.map((item) => normInfo(item) ?? item),
    });
  }
  blocks.push(...exerciseBlocks(module.exercices_corriges));
  return blocks;
}

function tableBlock(
  title: string,
  rows: RawRow[] | undefined,
  headerLabels: Record<string, string>,
): MathsRichBlock[] {
  if (!rows?.length) return [];
  const keys = Object.keys(rows[0]);
  return [
    {
      type: "truth_table",
      title,
      headers: keys.map(
        (key) =>
          headerLabels[key] ??
          key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
      ),
      rows: rows.map((row) =>
        keys.map((key) => {
          const value = row[key];
          return normInfo(
            typeof value === "boolean" ? (value ? "Oui" : "Non") : String(value ?? ""),
          ) ?? "";
        }),
      ),
    },
  ];
}

const sections: MathsRichChapterContent["sections"] = (source.modules ?? []).map(
  (module, moduleIndex) => {
    const section = module.sections?.[0];
    const introParts = [
      module.resume,
      module.objectifs_pedagogiques?.length
        ? `**Objectifs.**\n\n${module.objectifs_pedagogiques.map((item) => `- ${item}`).join("\n")}`
        : "",
      module.prerequis?.length
        ? `**Prérequis.**\n\n${module.prerequis.map((item) => `- ${item}`).join("\n")}`
        : "",
    ].filter(Boolean);
    return {
      id: String(moduleIndex + 1),
      title: stripTitleNumber(module.titre ?? `Module ${moduleIndex + 1}`),
      intro: normInfo(introParts.join("\n\n")),
      subsections: [
        {
          id: `${moduleIndex + 1}.1`,
          title: stripTitleNumber(section?.titre ?? module.titre ?? ""),
          blocks: section ? sectionBlocks(module, section) : [],
        },
      ],
    };
  },
);

const annexes = source.annexes;
const annexBlocks: MathsRichBlock[] = [
  ...tableBlock("Comparatif des tris", annexes?.tableau_comparatif_tris, {
    algorithme: "Algorithme",
    meilleur: "Meilleur cas",
    moyen: "Cas moyen",
    pire: "Pire cas",
    espace_aux: "Espace auxiliaire",
    en_place: "En place",
    stable: "Stable",
  }),
  ...tableBlock("Mémo C11 vs OCaml", annexes?.memento_c_vs_ocaml, {
    concept: "Concept",
    c11: "C11",
    ocaml: "OCaml",
  }),
  ...tableBlock("Guide de choix du paradigme", annexes?.guide_choix_paradigme, {
    indice_enonce: "Indice dans l’énoncé",
    paradigme: "Paradigme",
    complexite_cible: "Complexité cible",
  }),
];
for (const quiz of annexes?.quiz_auto_evaluation ?? []) {
  const correct = quiz.choix?.[quiz.reponse_index ?? -1];
  annexBlocks.push(
    exerciseBlock(
      undefined,
      [quiz.question, ...(quiz.choix ?? []).map((choix) => `- ${choix}`)].join("\n\n"),
      correct
        ? `**Bonne réponse :** ${correct}\n\n${quiz.explication ?? ""}`
        : quiz.explication,
      "Quiz",
    ),
  );
}
if (annexBlocks.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexes : comparatifs, guide et quiz",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Tableaux comparatifs et guide de choix",
        blocks: annexBlocks,
      },
    ],
  });
}

export const INFO_MP2I_ALGORITHMES_PROGRAMMES_CONTENT: MathsRichChapterContent = {
  introduction: normInfo(source.metadata?.titre) ?? "",
  sections,
};
