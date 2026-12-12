import rawContent from "./physique-filtrage.json";
import {
  describedMediaBlock,
  displayFormula,
  flattenFields,
  humanizeField,
  normalizeText,
  objectivesIntro,
} from "./physique-rich-helpers";
import type { MathsRichBlock, MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chapitre « Filtrage linéaire ».
 *
 * Le JSON éditorial (`physique-filtrage.json`, 15 pages) range le contenu
 * de chaque page dans des champs nommés (`introduction`, `formules_latex`,
 * `integrateur`, `exercice_type`…), en chaînes, listes ou objets imbriqués.
 * Chaque champ devient une sous-partie (titre = libellé du champ) ; les
 * listes de formules deviennent un bloc « Formules », l’`exercice_type` un
 * bloc exercice, et les autres valeurs sont aplaties génériquement
 * (`flattenFields`). Illustrations et animations n’y sont que décrites :
 * elles sont conservées en texte descriptif en fin de page.
 */

type RawPage = {
  page_number: number;
  titre: string;
  objectifs?: string[];
  contenu_cours?: Record<string, unknown>;
  illustrations?: { titre?: string; legende?: string; reference?: string }[];
  animations_gif?: { titre?: string; description?: string }[];
};

type RawChapter = { pages: RawPage[] };

const source = rawContent as unknown as RawChapter;

const FIELD_TITLES: Record<string, string> = {
  introduction: "Introduction",
  theoreme_fourier: "Théorème de Fourier",
  theoreme_parseval: "Théorème de Parseval",
  formule_parseval: "Formule de Parseval",
  proprietes_symetrie: "Propriétés de symétrie",
  exemples_classiques: "Exemples classiques",
  remarque_physique: "Remarque physique",
  definition: "Définition",
  definitions: "Définitions",
  notations_complexes: "Notations complexes",
  lien_equation_differentielle: "Lien avec l’équation différentielle",
  formule_ed_ht: "Formule de la fonction de transfert",
  impedances: "Impédances d’entrée et de sortie",
  effet_de_charge: "Effet de charge",
  condition_cascade: "Condition de cascade",
  propriete_additivite: "Propriété d’additivité",
  pentes_asymptotiques: "Pentes asymptotiques",
  quatre_familles: "Quatre familles de filtres",
  bande_passante: "Bande passante",
  explication_3db: "Explication du −3 dB",
  integrateur: "Comportement intégrateur",
  derivateur: "Comportement dérivateur",
  etude_circuit: "Étude du circuit",
  forme_canonique: "Forme canonique",
  comportement_remarquable: "Comportement remarquable",
  etude_resonance: "Étude de la résonance",
  formule_resonance: "Formule de résonance",
  asymptotes: "Asymptotes",
  bande_passante_et_acuite: "Bande passante et acuité",
  formules_bande_passante: "Formules de bande passante",
  interpretation: "Interprétation",
  passe_haut_ordre_2: "Passe-haut d’ordre 2",
  coupe_bande_rejecteur: "Coupe-bande (réjecteur)",
  methode_superposition: "Méthode de superposition",
  applications_mpsi: "Applications MPSI",
  taux_distorsion_harmonique: "Taux de distorsion harmonique",
  formule_thd: "Formule du THD",
  interet_filtrage_actif: "Intérêt du filtrage actif",
  exemple_passe_bas_actif: "Exemple de passe-bas actif",
  critere_stabilite: "Critère de stabilité",
  methode_rapide_identification: "Méthode rapide d’identification",
  exercice_type: "Exercice type",
  formules_latex: "Formules",
};

function fieldTitle(key: string): string {
  return FIELD_TITLES[key] ?? humanizeField(key);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function fieldBlocks(key: string, value: unknown): MathsRichBlock[] {
  if (key === "exercice_type" && isRecord(value)) {
    const correction = value.correction_detaillee;
    return [
      {
        type: "exercise",
        label: "Exercice type",
        statement: normalizeText(
          typeof value.enonce === "string" ? value.enonce : undefined,
        ),
        solution: normalizeText(
          Array.isArray(correction)
            ? correction
                .filter((item): item is string => typeof item === "string")
                .join("\n\n")
            : typeof correction === "string"
              ? correction
              : undefined,
        ),
      },
    ];
  }

  if (key === "formules_latex" && Array.isArray(value)) {
    const formules = value.filter((item): item is string => typeof item === "string");
    return [
      {
        type: "method",
        title: "Formules",
        content: normalizeText(formules.map(displayFormula).join("\n\n")),
      },
    ];
  }

  if (typeof value === "string") {
    const content = key.startsWith("formule_") ? displayFormula(value) : value;
    return [{ type: "text", content: normalizeText(content) }];
  }

  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return [
      {
        type: "text",
        content: normalizeText((value as string[]).map((item) => `- ${item}`).join("\n")),
      },
    ];
  }

  const parts = isRecord(value)
    ? flattenFields(value, new Set())
    : flattenFields({ [key]: value }, new Set());
  return [{ type: "text", content: normalizeText(parts.join("\n\n")) }];
}

const sections: MathsRichChapterContent["sections"] = source.pages.map((page) => {
  const entries = Object.entries(page.contenu_cours ?? {});
  const subsections = entries.map(([key, value], index) => ({
    id: `${page.page_number}.${index + 1}`,
    title: fieldTitle(key),
    blocks: fieldBlocks(key, value),
  }));

  const tail: MathsRichBlock[] = [
    ...(page.illustrations ?? [])
      .filter((illustration) => illustration.titre)
      .map((illustration) =>
        describedMediaBlock(
          illustration.titre ?? "",
          illustration.legende ?? "",
          illustration.reference ?? "",
        ),
      ),
    ...(page.animations_gif ?? [])
      .filter((animation) => animation.titre)
      .map((animation) =>
        describedMediaBlock(animation.titre ?? "", animation.description ?? ""),
      ),
  ];

  if (tail.length > 0 && subsections.length > 0) {
    subsections[subsections.length - 1].blocks.push(...tail);
  }

  return {
    id: String(page.page_number),
    title: page.titre,
    intro: objectivesIntro(page.objectifs),
    subsections,
  };
});

export const PHYSIQUE_FILTRAGE_CONTENT: MathsRichChapterContent = {
  introduction: "",
  sections,
};
