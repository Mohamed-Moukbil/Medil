import rawContent from "./info-bases-de-donnees.json";
import {
  bullets,
  codeBlock,
  exerciseBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Bases de données. » (informatique tronc commun 3.1).
 *
 * Le JSON éditorial (`info-bases-de-donnees.json`) découpe le cours en
 * 7 modules SQL/Python (`resume`, définitions/correspondances, blocs de
 * code SQL) ; le schéma fil rouge détaillé, les pièges de concours et les
 * exercices corrigés forment les parties annexes. Chaque module devient
 * une partie à une sous-partie ; le SQL et le Python sont conservés
 * verbatim dans des blocs `code`.
 */

type RawCode = {
  titre?: string;
  langage?: string;
  code?: string;
  resultat_ou_comportement?: string;
  remarque_concours?: string;
};
type RawModule = {
  titre: string;
  resume?: string;
  definitions?: Record<string, unknown>;
  correspondance_algebre_relationnelle?: Record<string, unknown>;
  blocs_code?: RawCode[];
};
type RawTable = {
  nom?: string;
  colonnes?: { nom?: string; type?: string; contraintes?: string[] }[];
  donnees_exemple?: unknown[][];
};
type RawPiege = {
  titre?: string;
  code_errone?: string;
  pourquoi_faux?: string;
  code_correct?: string;
};
type RawExercice = {
  difficulte?: string;
  enonce?: string;
  code_solution?: string;
  explication?: string;
};
type RawChapter = {
  schema_fil_rouge?: { description?: string; tables?: RawTable[] };
  ordre_execution_logique_sql?: string[];
  modules: RawModule[];
  pieges_concours?: RawPiege[];
  exercices_corriges?: RawExercice[];
};

const source = rawContent as unknown as RawChapter;

const DEFINITION_LABELS: Record<string, string> = {
  cle_primaire: "Clé primaire",
  cle_etrangere: "Clé étrangère",
  relation_n_m: "Relation N:M",
  valeur_null: "Valeur NULL",
  projection_pi: "Projection (π)",
  selection_sigma: "Restriction (σ)",
  renommage_rho: "Renommage (ρ)",
};

function dictDefinitionBlocks(
  record: Record<string, unknown> | undefined,
): MathsRichBlock[] {
  if (!record) return [];
  return Object.entries(record).map(([key, value]) => ({
    type: "definition" as const,
    title: DEFINITION_LABELS[key] ??
      key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
    content: normInfo(typeof value === "string" ? value : labelledDictText(value as Record<string, unknown>)),
  }));
}

function moduleBlocks(module: RawModule): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normInfo(module.resume) },
  ];

  blocks.push(...dictDefinitionBlocks(module.definitions));
  blocks.push(...dictDefinitionBlocks(module.correspondance_algebre_relationnelle));

  for (const code of module.blocs_code ?? []) {
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    if (code.resultat_ou_comportement) {
      blocks.push({
        type: "remark",
        title: "Résultat / comportement",
        content: normInfo(code.resultat_ou_comportement),
      });
    }
    if (code.remarque_concours) {
      blocks.push({
        type: "warning",
        title: "Remarque concours",
        content: normInfo(code.remarque_concours),
      });
    }
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.modules.map(
  (module, moduleIndex) => ({
    id: String(moduleIndex + 1),
    title: stripTitleNumber(module.titre),
    subsections: [
      {
        id: `${moduleIndex + 1}.1`,
        title: stripTitleNumber(module.titre),
        blocks: moduleBlocks(module),
      },
    ],
  }),
);

const schema = source.schema_fil_rouge;
if (schema?.tables?.length) {
  const partIndex = sections.length + 1;
  const schemaBlocks: MathsRichBlock[] = [];
  if (schema.description) {
    schemaBlocks.push({ type: "text", content: normInfo(schema.description) });
  }
  for (const table of schema.tables) {
    const colonnes = table.colonnes ?? [];
    if (table.donnees_exemple?.length && colonnes.length) {
      schemaBlocks.push({
        type: "truth_table",
        title: table.nom,
        headers: colonnes.map((colonne) => normInfo(colonne.nom) ?? ""),
        rows: table.donnees_exemple.map((row) =>
          row.map((cell) => normInfo(String(cell ?? "")) ?? ""),
        ),
      });
    }
    const contraintes = colonnes
      .filter((colonne) => colonne.contraintes?.length)
      .map(
        (colonne) =>
          `- **${colonne.nom}** (${colonne.type ?? ""}) : ${(colonne.contraintes ?? []).join(", ")}`,
      );
    if (contraintes.length) {
      schemaBlocks.push({
        type: "text",
        content: normInfo(
          `**Contraintes de la table ${table.nom ?? ""}.**\n\n${contraintes.join("\n")}`,
        ),
      });
    }
  }
  const annexSubsections: MathsRichChapterContent["sections"][number]["subsections"] = [
    {
      id: `${partIndex}.1`,
      title: "Schéma fil rouge",
      blocks: schemaBlocks,
    },
  ];
  if (source.ordre_execution_logique_sql?.length) {
    annexSubsections.push({
      id: `${partIndex}.2`,
      title: "Ordre d’exécution logique SQL",
      blocks: [
        {
          type: "method",
          title: "Ordre d’exécution logique",
          content: normInfo(bullets(source.ordre_execution_logique_sql)),
        },
      ],
    });
  }
  sections.push({
    id: String(partIndex),
    title: "Schéma fil rouge et ordre d’exécution SQL",
    subsections: annexSubsections,
  });
}

if (source.pieges_concours?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Pièges de concours",
    subsections: source.pieges_concours.map((piege, index) => {
      const blocks: MathsRichBlock[] = [];
      const errCode = codeBlock("Code erroné", piege.code_errone, "sql");
      if (errCode) blocks.push(errCode);
      if (piege.pourquoi_faux) {
        blocks.push({
          type: "warning",
          title: normInfo(piege.titre),
          content: normInfo(piege.pourquoi_faux),
        });
      }
      const correctCode = codeBlock("Code correct", piege.code_correct, "sql");
      if (correctCode) blocks.push(correctCode);
      return {
        id: `${partIndex}.${index + 1}`,
        title: stripTitleNumber(piege.titre ?? `Piège ${index + 1}`),
        blocks,
      };
    }),
  });
}

if (source.exercices_corriges?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Exercices corrigés",
    subsections: source.exercices_corriges.map((exercice, index) => {
      const blocks: MathsRichBlock[] = [
        exerciseBlock(
          exercice.difficulte ? `Exercice — ${exercice.difficulte}` : undefined,
          exercice.enonce,
          exercice.explication,
          "Exercice corrigé",
        ),
      ];
      const code = codeBlock("Solution SQL", exercice.code_solution, "sql");
      if (code) blocks.push(code);
      return {
        id: `${partIndex}.${index + 1}`,
        title: `Exercice ${index + 1}`,
        blocks,
      };
    }),
  });
}

export const INFO_BASES_DE_DONNEES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
