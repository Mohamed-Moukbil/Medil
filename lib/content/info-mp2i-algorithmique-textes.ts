import rawContent from "./info-mp2i-algorithmique-textes.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  frameCaption,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Algorithmique des textes. » (informatique MP2I 4.4).
 *
 * Le JSON éditorial (`info-mp2i-algorithmique-textes.json`) découpe le cours
 * en 7 chapitres (principe, définitions, complexité, blocs de code C/OCaml,
 * illustration ASCII, animation SVG et étapes, théorèmes) ; les tableaux
 * comparatifs, invariants et preuves, pièges, exercices corrigés et la suite
 * de tests forment la partie annexe. Chaque chapitre devient une partie à
 * une sous-partie ; le code est conservé verbatim dans des blocs `code`.
 */

type RawEtapes = { etapes?: { commentaire?: string }[] };
type RawChapitre = {
  titre?: string;
  resume?: string;
  principe?: string;
  formule_glissante?: string;
  point_cle?: string;
  definitions?: { terme?: string; definition?: string }[];
  complexite?: Record<string, unknown>;
  code_blocs?: { c?: string; ocaml?: string };
  illustration_ascii?: string;
  illustration_svg?: string;
  illustration_exemple_poids_31?: Record<string, unknown>;
  animation_svg?: string;
  animation_etapes?: RawEtapes;
  theoremes_cles?: string[];
  [key: string]: unknown;
};
type RawRow = Record<string, unknown>;
type RawChapter = {
  metadata?: { titre?: string };
  chapitres?: RawChapitre[];
  tableau_comparatif_recherche?: RawRow[];
  tableau_comparatif_compression?: RawRow[];
  invariants_et_preuves?: RawRow[];
  pieges_colles_et_concours?: string[];
  exercices_corriges?: {
    titre?: string;
    enonce?: string;
    astuce?: string;
    solution_c?: string;
    solution_ocaml?: string;
    correction?: Record<string, unknown>;
  }[];
  suite_de_tests?: { c?: string; ocaml?: string };
};

const source = rawContent as unknown as RawChapter;

const INTRO_KEYS = [
  "resume",
  "principe",
  "formule_glissante",
  "point_cle",
  "note_variante_horspool",
  "note_bon_suffixe",
  "attention",
  "cas_particulier_kwkwk",
] as const;

function rowsTable(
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

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  for (const key of INTRO_KEYS) {
    const value = chapitre[key];
    if (typeof value === "string" && value.trim())
      blocks.push({ type: "text", content: normInfo(value) });
  }
  for (const definition of chapitre.definitions ?? []) {
    blocks.push({
      type: "definition",
      title: definition.terme,
      content: normInfo(definition.definition),
    });
  }
  if (chapitre.theoremes_cles?.length)
    blocks.push({
      type: "theorem",
      title: "Théorèmes clés",
      content: normInfo(
        chapitre.theoremes_cles.map((item) => `- ${item}`).join("\n"),
      ),
    });
  if (chapitre.complexite) {
    const text = labelledDictText(chapitre.complexite);
    if (text) blocks.push({ type: "text", content: normInfo(text) });
  }

  const codeC = codeBlock("Code C", chapitre.code_blocs?.c, "c");
  if (codeC) blocks.push(codeC);
  const codeOcaml = codeBlock("Code OCaml", chapitre.code_blocs?.ocaml, "ocaml");
  if (codeOcaml) blocks.push(codeOcaml);

  if (chapitre.illustration_ascii) {
    const ascii = codeBlock("Schéma ASCII", chapitre.illustration_ascii, null);
    if (ascii) blocks.push(ascii);
  }
  if (chapitre.illustration_svg) {
    blocks.push(
      chapitre.illustration_svg.includes("<animate")
        ? animationBlock(chapitre.titre, undefined, chapitre.illustration_svg)
        : illustrationBlock(chapitre.titre, undefined, chapitre.illustration_svg),
    );
  }
  if (chapitre.illustration_exemple_poids_31) {
    const text = labelledDictText(chapitre.illustration_exemple_poids_31);
    if (text)
      blocks.push({
        type: "text",
        content: normInfo(`**Exemple chiffré (Huffman)**\n\n${text}`),
      });
  }
  if (chapitre.animation_svg) {
    blocks.push(
      chapitre.animation_svg.includes("<animate")
        ? animationBlock(chapitre.titre, undefined, chapitre.animation_svg)
        : illustrationBlock(chapitre.titre, undefined, chapitre.animation_svg),
    );
  }
  const etapes = chapitre.animation_etapes?.etapes;
  if (etapes?.length) {
    const captions = etapes
      .map((etape) => etape.commentaire)
      .filter((item): item is string => Boolean(item?.trim()));
    const caption =
      captions.length > 0
        ? captions.join(" · ")
        : (frameCaption(etapes as unknown[]) ?? undefined);
    blocks.push(animationBlock(chapitre.titre, normInfo(caption)));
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

const annexBlocks: MathsRichBlock[] = [
  ...rowsTable("Recherche de motif : comparatif", source.tableau_comparatif_recherche, {
    algorithme: "Algorithme",
    precalcul: "Précalcul",
    moyen: "Cas moyen",
    pire_cas: "Pire cas",
    memoire: "Mémoire",
    programme_mp2i: "Programme MP2I",
  }),
  ...rowsTable("Compression : comparatif", source.tableau_comparatif_compression, {
    algorithme: "Algorithme",
    type: "Type",
    passes: "Passes",
    transmet_dictionnaire: "Transmet le dictionnaire",
    usage_ideal: "Usage idéal",
  }),
];
for (const invariant of source.invariants_et_preuves ?? []) {
  const text = labelledDictText(invariant);
  if (text) annexBlocks.push({ type: "text", content: normInfo(text) });
}
if (source.pieges_colles_et_concours?.length)
  annexBlocks.push({
    type: "warning",
    title: "Pièges colles et concours",
    items: source.pieges_colles_et_concours.map((item) => normInfo(item) ?? item),
  });
for (const exo of source.exercices_corriges ?? []) {
  const statement = [
    exo.enonce,
    exo.astuce ? `**Astuce.** ${exo.astuce}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  annexBlocks.push(
    exerciseBlock(exo.titre, statement || undefined, undefined, "Exercice corrigé"),
  );
  const codeC = codeBlock("Solution C", exo.solution_c, "c");
  if (codeC) annexBlocks.push(codeC);
  const codeOcaml = codeBlock("Solution OCaml", exo.solution_ocaml, "ocaml");
  if (codeOcaml) annexBlocks.push(codeOcaml);
  if (exo.correction) {
    const text = labelledDictText(exo.correction);
    if (text) annexBlocks.push({ type: "text", content: normInfo(text) });
  }
}
const suiteC = codeBlock("Suite de tests (C)", source.suite_de_tests?.c, "c");
if (suiteC) annexBlocks.push(suiteC);
const suiteOcaml = codeBlock(
  "Suite de tests (OCaml)",
  source.suite_de_tests?.ocaml,
  "ocaml",
);
if (suiteOcaml) annexBlocks.push(suiteOcaml);

if (annexBlocks.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexe : comparatifs, invariants, exercices et tests",
    subsections: [
      { id: `${partIndex}.1`, title: "Synthèse et suite de tests", blocks: annexBlocks },
    ],
  });
}

export const INFO_MP2I_ALGORITHMIQUE_TEXTES_CONTENT: MathsRichChapterContent = {
  introduction: normInfo(source.metadata?.titre) ?? "",
  sections,
};
