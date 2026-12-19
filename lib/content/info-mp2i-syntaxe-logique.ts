import rawContent from "./info-mp2i-syntaxe-logique.json";
import {
  animationBlock,
  codeBlock,
  exerciseBlock,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Syntaxe des formules logiques. » (informatique MP2I 6.1).
 *
 * Le JSON éditorial (`info-mp2i-syntaxe-logique.json`) décrit l’alphabet,
 * puis 6 sections aux champs hétérogènes (définition inductive, théorème de
 * lecture unique, métriques, priorités, sous-formules, notations, substitutions)
 * ; les blocs de code (EBNF, OCaml, C…), illustrations, animations,
 * exercices corrigés et pièges forment la partie annexe. Chaque section
 * devient une partie à une sous-partie ; le code non exécutable (EBNF, JSON)
 * est conservé en blocs `code` sans langage.
 */

type RawSection = {
  titre?: string;
  [key: string]: unknown;
};
type RawChapter = {
  metadata?: { titre?: string };
  alphabet?: {
    variables_propositionnelles?: string;
    constantes?: Record<string, unknown>[];
    connecteurs?: Record<string, unknown>[];
    ponctuation?: string[];
  };
  sections?: RawSection[];
  blocs_de_code?: {
    titre?: string;
    langage?: string;
    compilation?: string;
    description?: string;
    code?: string;
  }[];
  illustrations?: Record<string, { titre?: string; ascii?: string; svg?: string }>;
  animations?: Record<string, unknown>;
  exercices_corriges?: { titre?: string; enonce?: string; correction?: string }[];
  pieges_et_bonnes_pratiques?: string[];
};

const source = rawContent as unknown as RawChapter;

function langOf(langage: string | undefined): string | null | undefined {
  if (!langage) return undefined;
  if (langage === "c99") return "c";
  if (langage === "ebnf" || langage === "json" || langage === "text") return null;
  return langage;
}

function humanize(key: string): string {
  const words = key.replace(/_/g, " ").trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : key;
}

function rowsTable(title: string, rows: Record<string, unknown>[]): MathsRichBlock[] {
  const keys = Object.keys(rows[0]);
  return [
    {
      type: "truth_table",
      title,
      headers: keys.map((key) => humanize(key)),
      rows: rows.map((row) =>
        keys.map((key) => {
          const value = row[key];
          const text = Array.isArray(value) ? value.join(" / ") : String(value ?? "");
          return normInfo(text) ?? "";
        }),
      ),
    },
  ];
}

function genericFieldBlocks(key: string, value: unknown): MathsRichBlock[] {
  if (typeof value === "string" && value.trim())
    return [{ type: "text", content: normInfo(value) }];
  if (Array.isArray(value) && value.length) {
    if (value.every((item) => typeof item === "string"))
      return [
        {
          type: "text",
          content: normInfo(
            `**${humanize(key)}**\n\n${value.map((item) => `- ${item}`).join("\n")}`,
          ),
        },
      ];
    if (value.every((item) => item && typeof item === "object"))
      return rowsTable(humanize(key), value as Record<string, unknown>[]);
  }
  if (value && typeof value === "object") {
    const text = labelledDictText(value as Record<string, unknown>);
    return text ? [{ type: "text", content: normInfo(text) }] : [];
  }
  return [];
}

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];

  for (const [key, value] of Object.entries(section)) {
    if (key === "id" || key === "titre") continue;

    if (key === "definition_inductive" && value && typeof value === "object") {
      const def = value as {
        ensemble?: string;
        cas_de_base?: string[];
        cas_inductifs?: string[];
      };
      const parts: string[] = [];
      if (def.ensemble) parts.push(def.ensemble);
      if (def.cas_de_base?.length)
        parts.push(
          `**Cas de base.**\n\n${def.cas_de_base.map((item) => `- ${item}`).join("\n")}`,
        );
      if (def.cas_inductifs?.length)
        parts.push(
          `**Cas inductifs.**\n\n${def.cas_inductifs.map((item) => `- ${item}`).join("\n")}`,
        );
      blocks.push({
        type: "definition",
        title: "Ensemble des formules (définition inductive)",
        content: normInfo(parts.join("\n\n")),
      });
      continue;
    }

    if (key === "theoreme_lecture_unique" && value && typeof value === "object") {
      const th = value as {
        enonce?: string;
        idee_preuve?: string[];
        consequence?: string;
      };
      blocks.push({
        type: "theorem",
        title: "Théorème de lecture unique",
        content: normInfo(th.enonce),
      });
      if (th.idee_preuve?.length)
        blocks.push({
          type: "proof",
          target: "Théorème de lecture unique",
          content: normInfo(
            th.idee_preuve.map((item, index) => `${index + 1}. ${item}`).join("\n\n"),
          ),
        });
      if (th.consequence)
        blocks.push({ type: "text", content: normInfo(th.consequence) });
      continue;
    }

    if (key === "remarque_langage" && typeof value === "string") {
      blocks.push({
        type: "remark",
        title: "Remarque sur le langage",
        content: normInfo(value),
      });
      continue;
    }

    if (key === "metriques" && Array.isArray(value)) {
      for (const metrique of value as { nom?: string; definition?: string }[]) {
        blocks.push({
          type: "definition",
          title: metrique.nom,
          content: normInfo(metrique.definition),
        });
      }
      continue;
    }

    if (key === "theoremes_classiques" && Array.isArray(value)) {
      for (const theoreme of value as { enonce?: string; preuve_esquisse?: string }[]) {
        blocks.push({
          type: "theorem",
          content: normInfo(theoreme.enonce),
        });
        if (theoreme.preuve_esquisse)
          blocks.push({
            type: "proof",
            target: "Théorème",
            content: normInfo(theoreme.preuve_esquisse),
          });
      }
      continue;
    }

    if (key === "exemples" && Array.isArray(value)) {
      const items = (value as { ecriture_allegee?: string; lecture_complete?: string }[])
        .map((exemple) => `- ${exemple.ecriture_allegee ?? ""} — ${exemple.lecture_complete ?? ""}`);
      blocks.push({
        type: "text",
        content: normInfo(`**Exemples**\n\n${items.join("\n")}`),
      });
      continue;
    }

    if (key === "piege" && typeof value === "string") {
      blocks.push({
        type: "warning",
        title: "Piège classique",
        content: normInfo(value),
      });
      continue;
    }

    if (
      key === "schema_induction_structurelle" &&
      value &&
      typeof value === "object"
    ) {
      const schema = value as { objectif?: string; etapes?: string[] };
      const parts: string[] = [];
      if (schema.objectif) parts.push(`**Objectif.** ${schema.objectif}`);
      if (schema.etapes?.length)
        parts.push(schema.etapes.map((item, index) => `${index + 1}. ${item}`).join("\n\n"));
      blocks.push({
        type: "proof",
        target: "Schéma d’induction structurelle",
        content: normInfo(parts.join("\n\n")),
      });
      continue;
    }

    if (key === "theoreme_rpn" && typeof value === "string") {
      blocks.push({
        type: "theorem",
        title: "Théorème (notation postfixée)",
        content: normInfo(value),
      });
      continue;
    }

    blocks.push(...genericFieldBlocks(key, value));
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = [];

const alphabet = source.alphabet;
const alphabetBlocks: MathsRichBlock[] = [];
if (alphabet?.variables_propositionnelles)
  alphabetBlocks.push({
    type: "text",
    content: normInfo(alphabet.variables_propositionnelles),
  });
if (alphabet?.constantes?.length)
  alphabetBlocks.push(...rowsTable("Constantes", alphabet.constantes));
if (alphabet?.connecteurs?.length)
  alphabetBlocks.push(...rowsTable("Connecteurs", alphabet.connecteurs));
if (alphabet?.ponctuation?.length)
  alphabetBlocks.push({
    type: "text",
    content: normInfo(
      `**Ponctuation.** ${alphabet.ponctuation.join(" ")}`,
    ),
  });
if (alphabetBlocks.length) {
  sections.push({
    id: "1",
    title: "Alphabet et notations",
    subsections: [
      { id: "1.1", title: "Alphabet et notations", blocks: alphabetBlocks },
    ],
  });
}

for (const [sectionIndex, section] of (source.sections ?? []).entries()) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: stripTitleNumber(section.titre ?? `Section ${sectionIndex + 1}`),
    subsections: [
      {
        id: `${partIndex}.1`,
        title: stripTitleNumber(section.titre ?? ""),
        blocks: sectionBlocks(section),
      },
    ],
  });
}

function framesCaption(frames: unknown[]): string | undefined {
  const captions = frames
    .map((frame) =>
      frame && typeof frame === "object" && "explication" in frame
        ? String((frame as { explication?: unknown }).explication ?? "")
        : "",
    )
    .filter(Boolean);
  return captions.length ? captions.join(" · ") : undefined;
}

const annexBlocks: MathsRichBlock[] = [];

for (const code of source.blocs_de_code ?? []) {
  if (code.description)
    annexBlocks.push({ type: "text", content: normInfo(code.description) });
  const block = codeBlock(code.titre, code.code, langOf(code.langage));
  if (block) annexBlocks.push(block);
  if (code.compilation)
    annexBlocks.push({
      type: "text",
      content: normInfo(`**Compilation / usage.** ${code.compilation}`),
    });
}

for (const ill of Object.values(source.illustrations ?? {})) {
  if (ill.svg) {
    annexBlocks.push(
      ill.svg.includes("<animate")
        ? animationBlock(ill.titre, undefined, ill.svg)
        : illustrationBlock(ill.titre, undefined, ill.svg),
    );
  } else if (ill.ascii) {
    const ascii = codeBlock(ill.titre ?? "Schéma", ill.ascii, null);
    if (ascii) annexBlocks.push(ascii);
  }
}

for (const [name, anim] of Object.entries(source.animations ?? {})) {
  if (Array.isArray(anim)) {
    annexBlocks.push(
      animationBlock(humanize(name), normInfo(framesCaption(anim))),
    );
    continue;
  }
  const record = anim as {
    titre?: string;
    svg?: string;
    instruction?: string;
    frames?: unknown[];
    etapes?: { regle?: string }[];
    critere?: string;
    resultat_final?: string;
  };
  const title = record.titre ?? humanize(name);
  if (record.svg) {
    annexBlocks.push(
      record.svg.includes("<animate")
        ? animationBlock(title, record.instruction, record.svg)
        : illustrationBlock(title, record.instruction, record.svg),
    );
  } else if (Array.isArray(record.frames)) {
    annexBlocks.push(
      animationBlock(title, normInfo(framesCaption(record.frames))),
    );
  } else if (Array.isArray(record.etapes)) {
    const caption = [
      record.critere ? `Critère : ${record.critere}` : "",
      record.resultat_final ? `Résultat : ${record.resultat_final}` : "",
      ...record.etapes
        .map((etape) => etape.regle)
        .filter((item): item is string => Boolean(item)),
    ]
      .filter(Boolean)
      .join(" · ");
    annexBlocks.push(animationBlock(title, normInfo(caption)));
  } else {
    const text = labelledDictText(record as Record<string, unknown>);
    if (text) annexBlocks.push({ type: "text", content: normInfo(text) });
  }
}

for (const exo of source.exercices_corriges ?? []) {
  annexBlocks.push(
    exerciseBlock(exo.titre, exo.enonce, exo.correction, "Exercice corrigé"),
  );
}
if (source.pieges_et_bonnes_pratiques?.length)
  annexBlocks.push({
    type: "warning",
    title: "Pièges et bonnes pratiques",
    items: source.pieges_et_bonnes_pratiques.map((item) => normInfo(item) ?? item),
  });

if (annexBlocks.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexe : codes, illustrations, animations et exercices",
    subsections: [
      { id: `${partIndex}.1`, title: "Matériel et exercices", blocks: annexBlocks },
    ],
  });
}

export const INFO_MP2I_SYNTAXE_LOGIQUE_CONTENT: MathsRichChapterContent = {
  introduction: normInfo(source.metadata?.titre) ?? "",
  sections,
};
