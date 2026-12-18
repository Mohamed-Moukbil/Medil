import rawContent from "./info-mp2i-discipline-programmation.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  frameCaption,
  illustrationBlock,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Discipline de programmation. » (informatique MP2I 1.2).
 *
 * Le JSON éditorial (`info-mp2i-discipline-programmation.json`) découpe le
 * cours en 9 chapitres (résumé, points clés, illustration SVG, animation
 * par trames éventuelle, blocs de code « avant / après » en C/OCaml ; le
 * chapitre 9 liste des anti-patterns), plus 3 exercices corrigés et une
 * checklist avant rendu en annexe. Chaque chapitre devient une partie à
 * une sous-partie ; le code est conservé verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  code?: string;
  mauvais_code?: string;
  bon_code?: string;
  explication?: string;
  diagnostic?: string;
};
type RawIllustration = {
  titre?: string;
  legende?: string;
  anime?: boolean;
  svg?: string;
};
type RawAnimation = {
  titre?: string;
  algorithme?: string;
  invariant?: string;
  variant?: string;
  frames?: unknown[];
};
type RawChapitre = {
  titre?: string;
  resume?: string;
  points_cles?: string[];
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
  blocs_de_code?: RawCode[];
  pieges?: RawCode[];
};
type RawExercice = {
  titre?: string;
  enonce?: string;
  code_a_corriger?: string;
  indices?: string[];
  correction?: {
    defauts_identifies?: string[];
    invariant?: string;
    variant?: string;
    langage?: string;
    code?: string;
    code_ocaml_bonus?: string;
  };
};
type RawChapter = {
  metadata?: { titre?: string; sous_titre?: string };
  chapitres?: RawChapitre[];
  exercices_corriges?: RawExercice[];
  checklist_avant_rendu?: Record<string, string[]>;
};

const source = rawContent as unknown as RawChapter;

function mediaBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  for (const ill of chapitre.illustrations ?? []) {
    if (!ill.svg) continue;
    out.push(
      ill.svg.includes("<animate") || ill.anime
        ? animationBlock(ill.titre, ill.legende, ill.svg.includes("<animate") ? ill.svg : undefined)
        : illustrationBlock(ill.titre, ill.legende, ill.svg),
    );
  }
  for (const anim of chapitre.animations ?? []) {
    const meta = [
      anim.algorithme,
      anim.invariant ? `**Invariant.** ${anim.invariant}` : "",
      anim.variant ? `**Variant.** ${anim.variant}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    if (meta) out.push({ type: "text", content: normInfo(meta) });
    out.push(
      animationBlock(anim.titre, normInfo(frameCaption(anim.frames))),
    );
  }
  return out;
}

function codePairBlocks(
  code: RawCode,
  badTitle: string,
  goodTitle: string,
): MathsRichBlock[] {
  const out: MathsRichBlock[] = [];
  const bad = codeBlock(badTitle, code.mauvais_code, code.langage);
  if (bad) out.push(bad);
  const good = codeBlock(goodTitle, code.bon_code, code.langage);
  if (good) out.push(good);
  if (!bad && !good) {
    const single = codeBlock(code.titre, code.code, code.langage);
    if (single) out.push(single);
  }
  const tail = code.explication ?? code.diagnostic;
  if (tail) out.push({ type: "text", content: normInfo(tail) });
  return out;
}

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  if (chapitre.resume) blocks.push({ type: "text", content: normInfo(chapitre.resume) });
  if (chapitre.points_cles?.length) {
    blocks.push({
      type: "text",
      content: normInfo(
        `**Points clés**\n\n${chapitre.points_cles.map((item) => `- ${item}`).join("\n")}`,
      ),
    });
  }
  blocks.push(...mediaBlocks(chapitre));
  for (const code of chapitre.blocs_de_code ?? []) {
    if (code.mauvais_code || code.bon_code) {
      blocks.push(
        ...codePairBlocks(
          code,
          `${code.titre ?? "Code"} — à éviter`,
          `${code.titre ?? "Code"} — version recommandée`,
        ),
      );
    } else {
      const block = codeBlock(code.titre, code.code, code.langage);
      if (block) blocks.push(block);
      if (code.explication)
        blocks.push({ type: "text", content: normInfo(code.explication) });
    }
  }
  for (const piege of chapitre.pieges ?? []) {
    blocks.push(...codePairBlocks(piege, `${piege.titre ?? "Piège"} — à éviter`, "Correction"));
  }
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = (source.chapitres ?? []).map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre ?? `Chapitre ${chapitreIndex + 1}`),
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
for (const exo of source.exercices_corriges ?? []) {
  const statement = [
    exo.enonce,
    exo.indices?.length
      ? `**Indices.**\n\n${exo.indices.map((item) => `- ${item}`).join("\n")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  const solutionParts = [
    exo.correction?.invariant ? `**Invariant.** ${exo.correction.invariant}` : "",
    exo.correction?.variant ? `**Variant.** ${exo.correction.variant}` : "",
    exo.correction?.defauts_identifies?.length
      ? `**Défauts identifiés.**\n\n${exo.correction.defauts_identifies.map((item) => `- ${item}`).join("\n")}`
      : "",
  ].filter(Boolean);
  annexBlocks.push(
    exerciseBlock(
      exo.titre,
      statement || undefined,
      solutionParts.length ? solutionParts.join("\n\n") : undefined,
      "Exercice corrigé",
    ),
  );
  const bad = codeBlock("Code à corriger", exo.code_a_corriger, "c");
  if (bad) annexBlocks.push(bad);
  const good = codeBlock(
    "Correction",
    exo.correction?.code,
    exo.correction?.langage ?? "c",
  );
  if (good) annexBlocks.push(good);
  const bonus = codeBlock(
    "Correction OCaml (bonus)",
    exo.correction?.code_ocaml_bonus,
    "ocaml",
  );
  if (bonus) annexBlocks.push(bonus);
}

const checklistLabels: Record<string, string> = {
  c: "Checklist C",
  ocaml: "Checklist OCaml",
  preuve_papier_concours: "Preuve papier (concours)",
};
const checklistBlocks: MathsRichBlock[] = Object.entries(
  source.checklist_avant_rendu ?? {},
).flatMap(([key, items]) =>
  items?.length
    ? [
        {
          type: "text" as const,
          content: normInfo(
            `**${checklistLabels[key] ?? key}**\n\n${items.map((item) => `- ${item}`).join("\n")}`,
          ),
        },
      ]
    : [],
);

if (annexBlocks.length || checklistBlocks.length) {
  const partIndex = sections.length + 1;
  const subsections: MathsRichChapterContent["sections"][number]["subsections"] = [];
  if (annexBlocks.length)
    subsections.push({ id: `${partIndex}.1`, title: "Exercices corrigés", blocks: annexBlocks });
  if (checklistBlocks.length)
    subsections.push({
      id: `${partIndex}.${subsections.length + 1}`,
      title: "Checklist avant rendu",
      blocks: checklistBlocks,
    });
  sections.push({ id: String(partIndex), title: "Annexes : exercices et checklist", subsections });
}

export const INFO_MP2I_DISCIPLINE_PROGRAMMATION_CONTENT: MathsRichChapterContent = {
  introduction:
    normInfo(
      [source.metadata?.titre, source.metadata?.sous_titre]
        .filter(Boolean)
        .join(" — "),
    ) ?? "",
  sections,
};
