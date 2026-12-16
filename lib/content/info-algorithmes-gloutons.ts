import rawContent from "./info-algorithmes-gloutons.json";
import {
  animationBlock,
  bullets,
  codeBlock,
  exerciseBlock,
  illustrationBlock,
  labelledDictText,
  normInfo,
  stripTitleNumber,
} from "./informatique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Algorithmes gloutons. » (informatique tronc commun 1.7).
 *
 * Le JSON éditorial (`info-algorithmes-gloutons.json`) découpe le cours en
 * 5 sections de concepts clés typés (`definition`, `methode`, `attention`,
 * `enonce`, `theoreme`, `analyse`, `preuve`, `outil_python`), chacune avec
 * un bloc de code Python et des illustrations/animations par traces ; les
 * exercices type concours et la fiche synthèse de colle forment les
 * parties annexes. Chaque section devient une partie et chaque concept une
 * sous-partie ; le code est conservé verbatim dans des blocs `code`.
 */

type RawConcept = {
  type?: string;
  titre?: string;
  contenu?: string;
  etapes?: string[];
};
type RawCode = {
  titre?: string;
  description?: string;
  langage?: string;
  code?: string;
  complexite?: Record<string, unknown> | string;
};
type RawMedia = {
  titre?: string;
  type?: string;
  legende?: string;
  contenu?: string;
};
type RawAnimation = {
  titre?: string;
  frames?: Record<string, unknown>[];
};
type RawSection = {
  titre: string;
  concepts_cles?: RawConcept[];
  code_blocks?: RawCode[];
  illustrations?: RawMedia[];
  animations?: RawAnimation[];
};
type RawExercice = {
  titre?: string;
  enonce?: string;
  solution_redigee?: string;
  code_python?: string;
};
type RawChapter = {
  sections: RawSection[];
  exercices_type_concours?: RawExercice[];
  fiche_synthese_colle?: {
    reflexes_face_a_un_sujet?: string[];
    complexites_a_connaitre?: unknown;
  };
};

const source = rawContent as unknown as RawChapter;

function conceptBlocks(concept: RawConcept): MathsRichBlock[] {
  const title = normInfo(concept.titre);
  const content = normInfo(concept.contenu);

  switch (concept.type) {
    case "definition":
      return [{ type: "definition", title, content }];
    case "theoreme":
      return [{ type: "theorem", title, content }];
    case "preuve":
      return [
        {
          type: "proof",
          target: concept.titre ? stripTitleNumber(concept.titre) : "Preuve",
          content,
        },
      ];
    case "attention":
      return [{ type: "warning", title, content }];
    case "methode":
    case "outil_python":
      return [
        {
          type: "method",
          title,
          content: normInfo(
            (concept.etapes ?? []).length
              ? concept.etapes
                  ?.map((etape, index) => `${index + 1}. ${etape}`)
                  .join("\n\n")
              : concept.contenu,
          ),
        },
      ];
    case "enonce":
      return [
        exerciseBlock(concept.titre, concept.contenu, undefined, "Énoncé"),
      ];
    default:
      return [
        {
          type: "text",
          content: normInfo(
            concept.titre ? `**${concept.titre}**\n\n${concept.contenu ?? ""}` : concept.contenu,
          ),
        },
      ];
  }
}

function codeBlocks(codes: RawCode[] | undefined): MathsRichBlock[] {
  const blocks: MathsRichBlock[] = [];
  for (const code of codes ?? []) {
    if (code.description) {
      blocks.push({ type: "text", content: normInfo(code.description) });
    }
    const block = codeBlock(code.titre, code.code, code.langage);
    if (block) blocks.push(block);
    if (code.complexite) {
      blocks.push({
        type: "method",
        title: "Complexités",
        content: normInfo(
          typeof code.complexite === "string"
            ? code.complexite
            : labelledDictText(code.complexite),
        ),
      });
    }
  }
  return blocks;
}

function frameCaption(frames: Record<string, unknown>[] | undefined): string | undefined {
  const actions = (frames ?? [])
    .map((frame) => frame.action)
    .filter((action): action is string => typeof action === "string");
  if (!actions.length) return undefined;
  const caption = actions.join(" · ");
  return caption.length > 400 ? `${caption.slice(0, 400)}…` : caption;
}

const sections: MathsRichChapterContent["sections"] = source.sections.map(
  (section, sectionIndex) => {
    const subsections = (section.concepts_cles ?? []).map((concept, index) => ({
      id: `${sectionIndex + 1}.${index + 1}`,
      title: concept.titre
        ? stripTitleNumber(concept.titre)
        : `Bloc ${index + 1}`,
      blocks: conceptBlocks(concept),
    }));

    const tail: MathsRichBlock[] = codeBlocks(section.code_blocks);
    for (const media of section.illustrations ?? []) {
      if (media.type === "svg" && media.contenu) {
        tail.push(illustrationBlock(media.titre, media.legende, media.contenu));
      } else if (media.contenu) {
        const block = codeBlock(media.titre, media.contenu, null);
        if (block) tail.push(block);
      }
    }
    for (const media of section.animations ?? []) {
      tail.push(
        animationBlock(media.titre, normInfo(frameCaption(media.frames))),
      );
    }
    if (tail.length > 0 && subsections.length > 0) {
      subsections[subsections.length - 1].blocks.push(...tail);
    }

    return {
      id: String(sectionIndex + 1),
      title: stripTitleNumber(section.titre),
      subsections,
    };
  },
);

if (source.exercices_type_concours?.length) {
  const partIndex = sections.length + 1;
  sections.push({
    id: String(partIndex),
    title: "Exercices type concours",
    subsections: source.exercices_type_concours.map((exercice, index) => {
      const blocks: MathsRichBlock[] = [
        exerciseBlock(
          exercice.titre,
          exercice.enonce,
          exercice.solution_redigee,
          "Exercice corrigé",
        ),
      ];
      const code = codeBlock("Code Python", exercice.code_python);
      if (code) blocks.push(code);
      return {
        id: `${partIndex}.${index + 1}`,
        title: stripTitleNumber(exercice.titre ?? `Exercice ${index + 1}`),
        blocks,
      };
    }),
  });
}

const fiche = source.fiche_synthese_colle;
if (fiche && (fiche.reflexes_face_a_un_sujet?.length || fiche.complexites_a_connaitre)) {
  const partIndex = sections.length + 1;
  const blocks: MathsRichBlock[] = [];
  if (fiche.reflexes_face_a_un_sujet?.length) {
    blocks.push({
      type: "method",
      title: "Réflexes face à un sujet",
      content: normInfo(bullets(fiche.reflexes_face_a_un_sujet)),
    });
  }
  const complexites = fiche.complexites_a_connaitre;
  if (Array.isArray(complexites) && complexites.length) {
    if (
      complexites.every(
        (item): item is Record<string, unknown> =>
          typeof item === "object" && item !== null,
      )
    ) {
      const keys = Object.keys(complexites[0]);
      blocks.push({
        type: "truth_table",
        title: "Complexités à connaître",
        headers: keys.map(
          (key) =>
            key.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()),
        ),
        rows: complexites.map((row) =>
          keys.map((key) => normInfo(String(row[key] ?? "")) ?? ""),
        ),
      });
    } else {
      blocks.push({
        type: "text",
        content: normInfo(
          complexites
            .map((item) => (typeof item === "string" ? `- ${item}` : ""))
            .filter(Boolean)
            .join("\n"),
        ),
      });
    }
  } else if (complexites && typeof complexites === "object") {
    blocks.push({
      type: "method",
      title: "Complexités à connaître",
      content: normInfo(
        labelledDictText(complexites as Record<string, unknown>),
      ),
    });
  } else if (typeof complexites === "string") {
    blocks.push({ type: "text", content: normInfo(complexites) });
  }
  if (blocks.length) {
    sections.push({
      id: String(partIndex),
      title: "Fiche synthèse de colle",
      subsections: [
        {
          id: `${partIndex}.1`,
          title: "Fiche synthèse de colle",
          blocks,
        },
      ],
    });
  }
}

export const INFO_ALGORITHMES_GLOUTONS_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
