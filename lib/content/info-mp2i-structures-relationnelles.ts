import rawContent from "./info-mp2i-structures-relationnelles.json";
import {
  animationBlock,
  codeBlock,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Structures de données relationnelles. » (informatique MP2I 3.4).
 *
 * Le JSON éditorial (`info-mp2i-structures-relationnelles.json`) traite les
 * graphes comme structures relationnelles : notions fondamentales
 * (vocabulaire, lemmes), puis 8 modules (représentations, parcours,
 * tri topologique, bipartition, Kosaraju, plus courts chemins, ACPM) avec
 * schéma ASCII, animation SVG et code C99/OCaml stocké en `code_lignes` ;
 * tableaux de complexités, pièges, programmes de test et fiche de révision
 * forment la partie annexe. Chaque module devient une partie à une
 * sous-partie ; le code est conservé verbatim dans des blocs `code`.
 */

type RawCodeLines = {
  langage?: string;
  description?: string;
  code_lignes?: string[];
  code?: string;
};
type RawModule = {
  titre?: string;
  resume?: string;
  schema_ascii?: string[];
  animation_svg?: string;
  code_c?: RawCodeLines;
  code_ocaml?: RawCodeLines;
  astuce_concours?: unknown;
};
type RawRow = Record<string, unknown>;
type RawChapter = {
  meta?: { titre?: string };
  notions_fondamentales?: {
    definition_formelle?: string;
    vocabulaire_cle?: { terme?: string; definition?: string }[];
    lemmes_essentiels?: unknown[];
  };
  tableaux_complexites?: {
    representations?: RawRow[];
    algorithmes?: RawRow[];
  };
  modules?: RawModule[];
  pieges_classiques_concours?: { piege?: string; explication?: string; correction?: string }[];
  programme_test_c?: RawCodeLines;
  programme_test_ocaml?: RawCodeLines;
  fiche_revision_express?: { guide_choix_algorithme?: RawRow[] };
};

const source = rawContent as unknown as RawChapter;

function langOf(langage: string | undefined): string | null | undefined {
  if (!langage) return undefined;
  return langage === "c99" ? "c" : langage;
}

function codeText(code: RawCodeLines | undefined): string | undefined {
  if (code?.code_lignes?.length) return code.code_lignes.join("\n");
  return code?.code;
}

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

function moduleBlocks(module: RawModule): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  if (module.schema_ascii?.length) {
    const ascii = codeBlock(
      "Schéma",
      module.schema_ascii.join("\n"),
      null,
    );
    if (ascii) blocks.push(ascii);
  }
  if (module.animation_svg) {
    blocks.push(
      module.animation_svg.includes("<animate")
        ? animationBlock(module.titre, undefined, module.animation_svg)
        : illustrationBlock(module.titre, undefined, module.animation_svg),
    );
  }
  for (const code of [module.code_c, module.code_ocaml]) {
    if (code?.description)
      blocks.push({ type: "text", content: normInfo(code.description) });
    const block = codeBlock(
      code?.langage === "ocaml" ? "Code OCaml" : "Code C",
      codeText(code),
      langOf(code?.langage),
    );
    if (block) blocks.push(block);
  }
  if (typeof module.astuce_concours === "string" && module.astuce_concours) {
    blocks.push({
      type: "remark",
      title: "Astuce de concours",
      content: normInfo(module.astuce_concours),
    });
  } else if (module.astuce_concours && typeof module.astuce_concours === "object") {
    blocks.push({
      type: "text",
      content: normInfo(
        labelledDictText(module.astuce_concours as Record<string, unknown>),
      ),
    });
  }
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = [];

const notions = source.notions_fondamentales;
const notionsBlocks: MathsRichBlock[] = [];
if (notions?.definition_formelle)
  notionsBlocks.push({
    type: "definition",
    title: "Graphe : définition formelle",
    content: normInfo(notions.definition_formelle),
  });
for (const vocab of notions?.vocabulaire_cle ?? []) {
  notionsBlocks.push({
    type: "definition",
    title: vocab.terme,
    content: normInfo(vocab.definition),
  });
}
if (notions?.lemmes_essentiels?.length) {
  const lemmes = notions.lemmes_essentiels.filter(
    (item): item is string => typeof item === "string",
  );
  if (lemmes.length)
    notionsBlocks.push({
      type: "text",
      content: normInfo(
        `**Lemmes essentiels**\n\n${lemmes.map((item) => `- ${item}`).join("\n")}`,
      ),
    });
}
if (notionsBlocks.length) {
  sections.push({
    id: "1",
    title: "Notions fondamentales",
    subsections: [
      { id: "1.1", title: "Définitions, vocabulaire et lemmes", blocks: notionsBlocks },
    ],
  });
}

for (const [moduleIndex, module] of (source.modules ?? []).entries()) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: stripTitleNumber(module.titre ?? `Module ${moduleIndex + 1}`),
    intro: normInfo(module.resume),
    subsections: [
      {
        id: `${partIndex}.1`,
        title: stripTitleNumber(module.titre ?? ""),
        blocks: moduleBlocks(module),
      },
    ],
  });
}

const annexBlocks: MathsRichBlock[] = [
  ...rowsTable("Complexités des représentations", source.tableaux_complexites?.representations, {
    operation: "Opération",
    matrice: "Matrice d’adjacence",
    listes: "Listes d’adjacence",
  }),
  ...rowsTable("Complexités des algorithmes", source.tableaux_complexites?.algorithmes, {
    algo: "Algorithme",
    temps_listes: "Temps (listes)",
    espace: "Espace",
    hypothese: "Hypothèse",
  }),
];
for (const piege of source.pieges_classiques_concours ?? []) {
  const parts = [
    piege.explication ? `**Explication.** ${piege.explication}` : "",
    piege.correction ? `**Correction.** ${piege.correction}` : "",
  ].filter(Boolean);
  annexBlocks.push({
    type: "warning",
    title: piege.piege,
    content: normInfo(parts.join("\n\n")),
  });
}
for (const programme of [source.programme_test_c, source.programme_test_ocaml]) {
  if (programme?.description)
    annexBlocks.push({ type: "text", content: normInfo(programme.description) });
  const block = codeBlock(
    programme?.langage === "ocaml" ? "Programme de test OCaml" : "Programme de test C",
    codeText(programme),
    langOf(programme?.langage),
  );
  if (block) annexBlocks.push(block);
}
annexBlocks.push(
  ...rowsTable("Guide de choix d’algorithme", source.fiche_revision_express?.guide_choix_algorithme, {
    probleme: "Problème",
    solution: "Solution",
  }),
);
if (annexBlocks.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexe : complexités, pièges, tests et révision",
    subsections: [
      { id: `${partIndex}.1`, title: "Synthèse et programmes de test", blocks: annexBlocks },
    ],
  });
}

export const INFO_MP2I_STRUCTURES_RELATIONNELLES_CONTENT: MathsRichChapterContent = {
  introduction: normInfo(source.meta?.titre) ?? "",
  sections,
};
