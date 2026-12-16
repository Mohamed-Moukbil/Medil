import rawContent from "./info-fonctions-recursives.json";
import {
  animationBlock,
  bullets,
  codeBlock,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Fonctions récursives. » (informatique tronc commun 1.6).
 *
 * Le JSON éditorial (`info-fonctions-recursives.json`) découpe le cours en
 * 5 chapitres référencant des registres globaux : `blocs_de_code` (par
 * `code_ids`), `illustrations_svg` (par `illustration_ref`) et
 * `animations` (par `animation_ref`) ; la fiche synthèse de khôlle forme
 * la partie annexe. Chaque chapitre devient une partie à une
 * sous-partie ; le code Python est conservé verbatim dans des blocs
 * `code`, les diagrammes ASCII dans des blocs `code` sans langage.
 */

type RawCodeEntry = {
  id?: string;
  titre?: string;
  langage?: string;
  code?: string;
  sortie_attendue?: string;
  points_cles?: string[];
  complexite_temporelle?: string;
  complexite_spatiale?: string;
};
type RawIllustrationEntry = { id?: string; titre?: string; svg_inline?: string };
type RawAnimationEntry = {
  id?: string;
  titre?: string;
  svg_anime?: string;
  frames?: unknown[];
};
type RawChapitre = {
  titre: string;
  resume?: string;
  notions_cles?: { terme?: string; definition?: string }[];
  typologie?: {
    type?: string;
    description?: string;
    forme_arbre?: string;
    remarque_python?: string;
  }[];
  methode_preuve?: Record<string, unknown>;
  tableau_recurrences_classiques?: Record<string, unknown>[];
  pieges_python_a_eviter?: string[];
  diagramme_ascii?: string;
  illustration_ref?: string;
  animation_ref?: string;
  code_ids?: string[];
};
type RawChapter = {
  chapitres: RawChapitre[];
  blocs_de_code?: RawCodeEntry[];
  illustrations_svg?: RawIllustrationEntry[];
  animations?: RawAnimationEntry[];
  fiche_synthese_kholle?: string[];
};

const source = rawContent as unknown as RawChapter;

const codeById = new Map(
  (source.blocs_de_code ?? [])
    .filter((entry) => entry.id)
    .map((entry) => [entry.id as string, entry]),
);
const illustrationById = new Map(
  (source.illustrations_svg ?? [])
    .filter((entry) => entry.id)
    .map((entry) => [entry.id as string, entry]),
);
const animationById = new Map(
  (source.animations ?? [])
    .filter((entry) => entry.id)
    .map((entry) => [entry.id as string, entry]),
);

function frameCaption(frames: unknown[] | undefined): string | undefined {
  const parts = (frames ?? []).map((frame) =>
    frame && typeof frame === "object"
      ? Object.values(frame as Record<string, unknown>)
          .map((value) => String(value))
          .join(" ")
      : String(frame),
  );
  if (!parts.length) return undefined;
  const caption = parts.join(" · ");
  return caption.length > 400 ? `${caption.slice(0, 400)}…` : caption;
}

function chapitreBlocks(chapitre: RawChapitre): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [
    { type: "text", content: normInfo(chapitre.resume) },
  ];

  for (const notion of chapitre.notions_cles ?? []) {
    blocks.push({
      type: "definition",
      title: normInfo(notion.terme),
      content: normInfo(notion.definition),
    });
  }

  for (const item of chapitre.typologie ?? []) {
    const body = [
      item.description ?? "",
      item.forme_arbre ? `**Forme d’arbre.** ${item.forme_arbre}` : "",
      item.remarque_python ? `**Remarque Python.** ${item.remarque_python}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
    blocks.push({
      type: "text",
      content: normInfo(item.type ? `**${item.type}**\n\n${body}` : body),
    });
  }

  if (chapitre.methode_preuve) {
    blocks.push({
      type: "proof",
      target: stripTitleNumber(chapitre.titre),
      content: normInfo(labelledDictText(chapitre.methode_preuve)),
    });
  }

  if (chapitre.tableau_recurrences_classiques?.length) {
    const rows = chapitre.tableau_recurrences_classiques;
    const keys = Object.keys(rows[0]);
    const headerLabels: Record<string, string> = {
      recurrence: "Récurrence",
      solution: "Solution",
      exemple: "Exemple",
    };
    blocks.push({
      type: "truth_table",
      title: "Récurrences classiques",
      headers: keys.map(
        (key) =>
          headerLabels[key] ??
          key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
      ),
      rows: rows.map((row) =>
        keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
      ),
    });
  }

  if (chapitre.pieges_python_a_eviter?.length) {
    blocks.push({
      type: "warning",
      title: "Pièges Python à éviter",
      content: normInfo(bullets(chapitre.pieges_python_a_eviter)),
    });
  }

  const diagramme = codeBlock("Diagramme", chapitre.diagramme_ascii, null);
  if (diagramme) blocks.push(diagramme);

  for (const codeId of chapitre.code_ids ?? []) {
    const entry = codeById.get(codeId);
    if (!entry) continue;
    const block = codeBlock(entry.titre, entry.code, entry.langage);
    if (block) blocks.push(block);
    const sortieParts: string[] = [];
    if (entry.sortie_attendue) sortieParts.push(entry.sortie_attendue);
    if (entry.points_cles?.length) sortieParts.push(bullets(entry.points_cles));
    if (sortieParts.length) {
      blocks.push({
        type: "remark",
        title: "Sortie et points clés",
        content: normInfo(sortieParts.join("\n\n")),
      });
    }
    const complexites: Record<string, unknown> = {};
    if (entry.complexite_temporelle) {
      complexites.complexite_temporelle = entry.complexite_temporelle;
    }
    if (entry.complexite_spatiale) {
      complexites.complexite_spatiale = entry.complexite_spatiale;
    }
    if (Object.keys(complexites).length) {
      blocks.push({
        type: "method",
        title: "Complexités",
        content: normInfo(labelledDictText(complexites)),
      });
    }
  }

  const illustration = chapitre.illustration_ref
    ? illustrationById.get(chapitre.illustration_ref)
    : undefined;
  if (illustration?.svg_inline) {
    blocks.push(
      illustrationBlock(
        illustration.titre,
        undefined,
        illustration.svg_inline,
      ),
    );
  }

  const animation = chapitre.animation_ref
    ? animationById.get(chapitre.animation_ref)
    : undefined;
  if (animation) {
    blocks.push(
      animationBlock(
        animation.titre,
        normInfo(frameCaption(animation.frames)),
        animation.svg_anime,
      ),
    );
  }

  return blocks;
}

const sections: MathsRichChapterContent["sections"] = source.chapitres.map(
  (chapitre, chapitreIndex) => ({
    id: String(chapitreIndex + 1),
    title: stripTitleNumber(chapitre.titre),
    subsections: [
      {
        id: `${chapitreIndex + 1}.1`,
        title: stripTitleNumber(chapitre.titre),
        blocks: chapitreBlocks(chapitre),
      },
    ],
  }),
);

if (source.fiche_synthese_kholle?.length) {
  const partIndex = sections.length + 1;
  const blocks: MathsRichBlock[] = [
    {
      type: "method",
      title: "Fiche synthèse de khôlle",
      content: normInfo(source.fiche_synthese_kholle.join("\n\n")),
    },
  ];
  // Animation orpheline du registre (non référencée par les chapitres).
  const referenced = new Set(
    source.chapitres.flatMap((chapitre) =>
      chapitre.animation_ref ? [chapitre.animation_ref] : [],
    ),
  );
  for (const entry of source.animations ?? []) {
    if (entry.id && !referenced.has(entry.id)) {
      blocks.push(
        animationBlock(
          entry.titre,
          normInfo(frameCaption(entry.frames)),
          entry.svg_anime,
        ),
      );
    }
  }
  sections.push({
    id: String(partIndex),
    title: "Fiche synthèse de khôlle",
    subsections: [
      {
        id: `${partIndex}.1`,
        title: "Fiche synthèse de khôlle",
        blocks,
      },
    ],
  });
}

export const INFO_FONCTIONS_RECURSIVES_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
