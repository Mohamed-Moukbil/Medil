import rawContent from "./info-mp2i-semantique-verite.json";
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
import { displayFormula } from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Sémantique de vérité du calcul propositionnel. » (informatique
 * MP2I 6.2).
 *
 * Le JSON éditorial (`info-mp2i-semantique-verite.json`) découpe le cours en
 * 7 sections de blocs typés (définitions, règles sémantiques, théorèmes,
 * tables de vérité, classification, algorithmes, synthèses), avec
 * illustrations SVG statiques, animations par trames et blocs de code
 * C11/OCaml stockés en `code_lignes` ; comparatif de complexités, pièges et
 * exercices corrigés forment la partie annexe. Chaque section devient une
 * partie à une sous-partie ; le code est conservé verbatim dans des blocs
 * `code`.
 */

type RawContenu = {
  type?: string;
  nom?: string;
  enonce?: string;
  enonce_latex?: string;
  precision?: string;
  preuve_idee?: string;
  corollaire?: string;
  details?: Record<string, unknown>;
  equations_latex?: string[];
  colonnes?: string[];
  lignes?: string[][];
  principe?: string;
  explication?: string;
  [key: string]: unknown;
};
type RawIllustration = { titre?: string; svg?: string };
type RawAnimation = { titre?: string; frames?: unknown[] };
type RawCode = {
  titre?: string;
  langage?: string;
  code?: string;
  code_lignes?: string[];
  complexite?: string;
  remarque?: string;
};
type RawSection = {
  titre?: string;
  contenu?: RawContenu[];
  illustrations?: RawIllustration[];
  animations?: RawAnimation[];
  blocs_de_code?: RawCode[];
};
type RawChapter = {
  meta?: { titre?: string };
  sections?: RawSection[];
  comparatif_complexites?: Record<string, unknown>[];
  pieges_classiques_concours?: string[];
  exercices_corriges?: { enonce?: string; indice?: string; solution?: string }[];
};

const source = rawContent as unknown as RawChapter;

function contenuBlocks(bloc: RawContenu): MathsRichBlock[] {
  switch (bloc.type) {
    case "definition": {
      const parts: string[] = [];
      if (bloc.enonce_latex) parts.push(displayFormula(bloc.enonce_latex));
      if (bloc.enonce) parts.push(bloc.enonce);
      if (bloc.details) {
        const text = labelledDictText(bloc.details);
        if (text) parts.push(text);
      }
      if (bloc.precision) parts.push(bloc.precision);
      if (bloc.theoremes) {
        const text = labelledDictText({
          theoremes: bloc.theoremes,
        } as Record<string, unknown>);
        if (text) parts.push(text);
      }
      return [
        {
          type: "definition",
          title: blockTitle(bloc),
          content: normInfo(parts.join("\n\n")),
        },
      ];
    }
    case "theoreme": {
      const out: MathsRichBlock[] = [
        {
          type: "theorem",
          title: blockTitle(bloc),
          content: normInfo(
            bloc.enonce_latex
              ? displayFormula(bloc.enonce_latex)
              : bloc.enonce,
          ),
        },
      ];
      if (bloc.preuve_idee)
        out.push({
          type: "proof",
          target: bloc.nom ?? "Théorème",
          content: normInfo(bloc.preuve_idee),
        });
      if (bloc.corollaire)
        out.push({
          type: "corollary",
          content: normInfo(bloc.corollaire),
        });
      return out;
    }
    case "regles_semantiques":
      return [
        {
          type: "method",
          title: "Règles sémantiques",
          content: normInfo(
            (bloc.equations_latex ?? []).map(displayFormula).join("\n\n"),
          ),
        },
      ];
    case "table_verite_connecteurs": {
      if (!bloc.colonnes?.length || !bloc.lignes?.length) return [];
      return [
        {
          type: "truth_table",
          headers: bloc.colonnes.map((colonne) => normInfo(colonne) ?? ""),
          rows: bloc.lignes.map((row) =>
            row.map((cell) => normInfo(String(cell ?? "")) ?? ""),
          ),
        },
      ];
    }
    case "classification": {
      const out: MathsRichBlock[] = [];
      const proprietes = (bloc.proprietes ?? []) as {
        nom?: string;
        latex?: string;
        exemple?: string;
      }[];
      if (proprietes.length)
        out.push({
          type: "truth_table",
          title: "Classification sémantique",
          headers: ["Propriété", "Forme logique", "Exemple"],
          rows: proprietes.map((propriete) => [
            normInfo(propriete.nom ?? "") ?? "",
            normInfo(propriete.latex ? `$${propriete.latex}$` : "") ?? "",
            normInfo(propriete.exemple ?? "") ?? "",
          ]),
        });
      const dualites = (bloc.dualites ?? []) as string[];
      const dualitesText = dualites.filter(
        (item): item is string => typeof item === "string" && item.trim() !== "",
      );
      if (dualitesText.length)
        out.push({
          type: "text",
          content: normInfo(
            `**Dualités.**\n\n${dualitesText.map((item) => `- ${item}`).join("\n")}`,
          ),
        });
      return out;
    }
    case "algorithme":
      return [
        {
          type: "method",
          title: bloc.nom,
          content: normInfo(bloc.principe ?? bloc.explication),
        },
      ];
    case "principe": {
      const parts = [
        bloc.nom ? `**${bloc.nom}**` : "",
        bloc.explication ?? bloc.principe ?? "",
      ].filter(Boolean);
      return [{ type: "text", content: normInfo(parts.join("\n\n")) }];
    }
    default: {
      const rest = Object.fromEntries(
        Object.entries(bloc).filter(([key]) => key !== "type"),
      );
      const text = labelledDictText(rest);
      return text ? [{ type: "text", content: normInfo(text) }] : [];
    }
  }
}

function blockTitle(bloc: RawContenu): string | undefined {
  return bloc.nom;
}

function sectionBlocks(section: RawSection): MathsRichBlock[] {
  const blocks = (section.contenu ?? []).flatMap(contenuBlocks);

  for (const ill of section.illustrations ?? []) {
    if (!ill.svg) continue;
    blocks.push(
      ill.svg.includes("<animate")
        ? animationBlock(ill.titre, undefined, ill.svg)
        : illustrationBlock(ill.titre, undefined, ill.svg),
    );
  }
  for (const anim of section.animations ?? []) {
    blocks.push(
      animationBlock(anim.titre, normInfo(frameCaption(anim.frames))),
    );
  }
  for (const code of section.blocs_de_code ?? []) {
    const block = codeBlock(
      code.titre,
      code.code_lignes?.length ? code.code_lignes.join("\n") : code.code,
      code.langage,
    );
    if (block) blocks.push(block);
    const meta: string[] = [];
    if (code.complexite) meta.push(`**Complexité.** ${code.complexite}`);
    if (code.remarque) meta.push(code.remarque);
    if (meta.length) blocks.push({ type: "text", content: normInfo(meta.join("\n\n")) });
  }
  return blocks;
}

const sections: MathsRichChapterContent["sections"] = (source.sections ?? []).map(
  (section, sectionIndex) => ({
    id: String(sectionIndex + 1),
    title: stripTitleNumber(section.titre ?? `Section ${sectionIndex + 1}`),
    subsections: [
      {
        id: `${sectionIndex + 1}.1`,
        title: stripTitleNumber(section.titre ?? ""),
        blocks: sectionBlocks(section),
      },
    ],
  }),
);

const annexBlocks: MathsRichBlock[] = [];
if (source.comparatif_complexites?.length) {
  const rows = source.comparatif_complexites;
  const keys = Object.keys(rows[0]);
  const labels: Record<string, string> = {
    methode: "Méthode",
    temps: "Temps",
    memoire: "Mémoire",
    remarque: "Remarque",
  };
  annexBlocks.push({
    type: "truth_table",
    title: "Comparatif des complexités",
    headers: keys.map((key) => labels[key] ?? key),
    rows: rows.map((row) =>
      keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
    ),
  });
}
if (source.pieges_classiques_concours?.length)
  annexBlocks.push({
    type: "warning",
    title: "Pièges classiques de concours",
    items: source.pieges_classiques_concours.map((item) => normInfo(item) ?? item),
  });
for (const exo of source.exercices_corriges ?? []) {
  const statement = [
    exo.enonce,
    exo.indice ? `**Indice.** ${exo.indice}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  annexBlocks.push(
    exerciseBlock(undefined, statement || undefined, exo.solution, "Exercice corrigé"),
  );
}
if (annexBlocks.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Annexe : complexités, pièges et exercices",
    subsections: [
      { id: `${partIndex}.1`, title: "Synthèse et exercices corrigés", blocks: annexBlocks },
    ],
  });
}

export const INFO_MP2I_SEMANTIQUE_VERITE_CONTENT: MathsRichChapterContent = {
  introduction: normInfo(source.meta?.titre) ?? "",
  sections,
};
