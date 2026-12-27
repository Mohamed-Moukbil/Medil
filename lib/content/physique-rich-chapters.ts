import { normalizeRichText } from "./maths-editorial-normalize";
import type { MathsRichChapterContent } from "./maths-rich-types";

/**
 * Chargement à la demande du contenu riche d’un chapitre de physique.
 *
 * Même principe que `maths-rich-chapters.ts` : l’adaptateur (et le JSON
 * éditorial) ne sont importés que pour la page du chapitre concerné, au
 * lieu d’être embarqués dans chaque isolate Cloudflare.
 */

const RICH_CHAPTER_LOADERS: Record<
  string,
  () => Promise<{ content: MathsRichChapterContent }>
> = {
  "formation-des-images": async () => ({
    content: (await import("./physique-formation-des-images"))
      .PHYSIQUE_FORMATION_DES_IMAGES_CONTENT,
  }),
  "signaux-electriques-arqs": async () => ({
    content: (await import("./physique-signaux-arqs")).PHYSIQUE_SIGNAUX_ARQS_CONTENT,
  }),
  "circuit-lineaire-premier-ordre": async () => ({
    content: (await import("./physique-circuits-premier-ordre"))
      .PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT,
  }),
  "oscillateurs-libres-forces": async () => ({
    content: (await import("./physique-oscillateurs")).PHYSIQUE_OSCILLATEURS_CONTENT,
  }),
  "filtrage-lineaire": async () => ({
    content: (await import("./physique-filtrage")).PHYSIQUE_FILTRAGE_CONTENT,
  }),
  "description-mouvement-point": async () => ({
    content: (await import("./physique-description-mouvement"))
      .PHYSIQUE_DESCRIPTION_MOUVEMENT_CONTENT,
  }),
  "propagation-d-un-signal": async () => ({
    content: (await import("./physique-propagation-signal"))
      .PHYSIQUE_PROPAGATION_SIGNAL_CONTENT,
  }),
  "lois-de-newton": async () => ({
    content: (await import("./physique-lois-de-newton")).PHYSIQUE_LOIS_DE_NEWTON_CONTENT,
  }),
  "approche-energetique-mouvement": async () => ({
    content: (await import("./physique-approche-energetique"))
      .PHYSIQUE_APPROCHE_ENERGETIQUE_CONTENT,
  }),
  "particules-chargees-champs": async () => ({
    content: (await import("./physique-particules-chargees"))
      .PHYSIQUE_PARTICULES_CHARGEES_CONTENT,
  }),
  "transformations-de-la-matiere": async () => ({
    content: (await import("./physique-transformations-matiere"))
      .PHYSIQUE_TRANSFORMATIONS_MATIERE_CONTENT,
  }),
  "description-systeme-etat-final": async () => ({
    content: (await import("./physique-description-systeme"))
      .PHYSIQUE_DESCRIPTION_SYSTEME_CONTENT,
  }),
  "evolution-temporelle-systeme-chimique": async () => ({
    content: (await import("./physique-evolution-temporelle-chimique"))
      .PHYSIQUE_EVOLUTION_TEMPORELLE_CHIMIQUE_CONTENT,
  }),
  "structure-entites-chimiques": async () => ({
    content: (await import("./physique-structure-entites-chimiques"))
      .PHYSIQUE_STRUCTURE_ENTITES_CHIMIQUES_CONTENT,
  }),
  "relations-structure-proprietes": async () => ({
    content: (await import("./physique-relations-structure-proprietes"))
      .PHYSIQUE_RELATIONS_STRUCTURE_PROPRIETES_CONTENT,
  }),
  "structure-proprietes-macroscopiques": async () => ({
    content: (await import("./physique-structure-proprietes-macroscopiques"))
      .PHYSIQUE_STRUCTURE_PROPRIETES_MACROSCOPIQUES_CONTENT,
  }),
  "regime-sinusoidal-force": async () => ({
    content: (await import("./physique-regime-sinusoidal-force"))
      .PHYSIQUE_REGIME_SINUSOIDAL_FORCE_CONTENT,
  }),
  "transitions-de-phases": async () => ({
    content: (await import("./physique-transitions-de-phases"))
      .PHYSIQUE_TRANSITIONS_DE_PHASES_CONTENT,
  }),
  "statique-des-fluides": async () => ({
    content: (await import("./physique-statique-des-fluides"))
      .PHYSIQUE_STATIQUE_DES_FLUIDES_CONTENT,
  }),
  "reactivite-especes-organiques": async () => ({
    content: (await import("./physique-reactivite-organique"))
      .PHYSIQUE_REACTIVITE_ORGANIQUE_CONTENT,
  }),
  "mecanisme-reactionnel": async () => ({
    content: (await import("./physique-mecanisme-reactionnel"))
      .PHYSIQUE_MECANISME_REACTIONNEL_CONTENT,
  }),
  "spectroscopie-caracterisation": async () => ({
    content: (await import("./physique-spectroscopie-caracterisation"))
      .PHYSIQUE_SPECTROSCOPIE_CARACTERISATION_CONTENT,
  }),
  "oxydo-reduction-organique": async () => ({
    content: (await import("./physique-oxydo-reduction-organique"))
      .PHYSIQUE_OXYDO_REDUCTION_ORGANIQUE_CONTENT,
  }),
  "activation-groupes-caracteristiques": async () => ({
    content: (await import("./physique-activation-groupes"))
      .PHYSIQUE_ACTIVATION_GROUPES_CONTENT,
  }),
  "protection-strategie-synthese": async () => ({
    content: (await import("./physique-protection-synthese"))
      .PHYSIQUE_PROTECTION_SYNTHESE_CONTENT,
  }),
  // Variante MP2I « premier et deuxième ordre » : le cours du premier ordre,
  // augmenté des parties « oscillateur harmonique amorti » (mise en équation
  // et trois régimes) du chapitre Oscillateurs, renumérotées en partie 16.
  "circuit-lineaire-deux-ordres": async () => {
    const [premierOrdre, oscillateurs] = await Promise.all([
      import("./physique-circuits-premier-ordre"),
      import("./physique-oscillateurs"),
    ]);
    const amorti = oscillateurs.PHYSIQUE_OSCILLATEURS_CONTENT.sections.slice(3, 5);
    const subsections = amorti
      .flatMap((section) => section.subsections)
      .map((subsection, index) => ({ ...subsection, id: `16.${index + 1}` }));
    return {
      content: {
        introduction: "",
        sections: [
          ...premierOrdre.PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT.sections,
          {
            id: "16",
            title: "Oscillateur harmonique amorti : deuxième ordre en régime libre",
            subsections,
          },
        ],
      },
    };
  },
  /* ---------------------------------------------------------------- */
  /* Deuxième semestre MPSI (JSON éditoriaux des 16 cours fournis)     */
  /* ---------------------------------------------------------------- */
  "moment-cinetique": async () => ({
    content: (await import("./physique-moment-cinetique"))
      .PHYSIQUE_MOMENT_CINETIQUE_CONTENT,
  }),
  "champ-force-centrale-conservatif": async () => ({
    content: (await import("./physique-champ-central-conservatif"))
      .PHYSIQUE_CHAMP_CENTRAL_CONSERVATIF_CONTENT,
  }),
  "mouvement-d-un-solide": async () => ({
    content: (await import("./physique-mouvement-solide"))
      .PHYSIQUE_MOUVEMENT_SOLIDE_CONTENT,
  }),
  "descriptions-systeme-equilibre": async () => ({
    content: (await import("./physique-systeme-equilibre"))
      .PHYSIQUE_SYSTEME_EQUILIBRE_CONTENT,
  }),
  "energie-echangee-transformation": async () => ({
    content: (await import("./physique-energie-echangee"))
      .PHYSIQUE_ENERGIE_ECHANGEE_CONTENT,
  }),
  "premier-principe-bilans-energie": async () => ({
    content: (await import("./physique-energie-echangee"))
      .PHYSIQUE_PREMIER_PRINCIPE_CONTENT,
  }),
  "deuxieme-principe-bilans-entropie": async () => ({
    content: (await import("./physique-deuxieme-principe"))
      .PHYSIQUE_DEUXIEME_PRINCIPE_CONTENT,
  }),
  "machines-thermiques": async () => ({
    content: (await import("./physique-machines-thermiques"))
      .PHYSIQUE_MACHINES_THERMIQUES_CONTENT,
  }),
  "induction-forces-laplace": async () => ({
    content: (await import("./physique-induction-forces-laplace"))
      .PHYSIQUE_INDUCTION_FORCES_LAPLACE_CONTENT,
  }),
  "champ-magnetique": async () => ({
    content: (await import("./physique-champ-magnetique"))
      .PHYSIQUE_CHAMP_MAGNETIQUE_CONTENT,
  }),
  "actions-champ-magnetique": async () => ({
    content: (await import("./physique-champ-magnetique"))
      .PHYSIQUE_ACTIONS_CHAMP_MAGNETIQUE_CONTENT,
  }),
  "lois-de-l-induction": async () => ({
    content: (await import("./physique-lois-induction"))
      .PHYSIQUE_LOIS_INDUCTION_CONTENT,
  }),
  "circuit-fixe-champ-variable": async () => ({
    content: (await import("./physique-lois-induction"))
      .PHYSIQUE_CIRCUIT_FIXE_CONTENT,
  }),
  "circuit-mobile-champ-stationnaire": async () => ({
    content: (await import("./physique-circuit-mobile-magnetique"))
      .PHYSIQUE_CIRCUIT_MOBILE_CONTENT,
  }),
  "introduction-physique-quantique": async () => ({
    content: (await import("./physique-introduction-quantique"))
      .PHYSIQUE_INTRODUCTION_QUANTIQUE_CONTENT,
  }),
  "structure-proprietes-solides": async () => ({
    content: (await import("./physique-structure-proprietes-solides"))
      .PHYSIQUE_STRUCTURE_PROPRIETES_SOLIDES_CONTENT,
  }),
  "transformations-chimiques-solution-aqueuse": async () => ({
    content: (await import("./physique-transformations-solution-aqueuse"))
      .PHYSIQUE_TRANSFORMATIONS_SOLUTION_AQUEUSE_CONTENT,
  }),
  "reactions-acide-base-precipitation": async () => ({
    content: (await import("./physique-acide-base-precipitation"))
      .PHYSIQUE_ACIDE_BASE_PRECIPITATION_CONTENT,
  }),
  "reactions-oxydo-reduction": async () => ({
    content: (await import("./physique-oxydoreduction"))
      .PHYSIQUE_OXYDOREDUCTION_CONTENT,
  }),
  // Variante MP2I du chapitre « Descriptions d’un système à l’équilibre » :
  // cours MPSI (6 parties) augmenté du modèle de la phase condensée
  // incompressible indilatable (ancienne section compacte MP2I), en partie 7.
  "descriptions-systeme-equilibre-mp2i": async () => {
    const base = (await import("./physique-systeme-equilibre"))
      .PHYSIQUE_SYSTEME_EQUILIBRE_CONTENT;
    return {
      content: {
        introduction: "",
        sections: [
          ...base.sections,
          {
            id: "7",
            title:
              "Le modèle de la phase condensée incompressible indilatable",
            subsections: [
              {
                id: "7.1",
                title:
                  "Le modèle de la phase condensée incompressible indilatable",
                blocks: [
                  {
                    type: "text",
                    content: normalizeRichText(
                      "Une phase condensée, solide ou liquide, est souvent modélisée comme incompressible et indilatable : son volume ne dépend pratiquement ni de la pression ni de la température, et sa masse volumique reste constante.\n\nDans ce modèle, le travail des forces de pression est négligeable devant les transferts thermiques. L’énergie interne et l’enthalpie ne dépendent alors que de la température.",
                    ),
                  },
                  {
                    type: "method",
                    title: "Formule",
                    content: normalizeRichText(
                      "$$\\mathrm{d}V=0,\\qquad \\Delta U=\\Delta H=mc\\,\\Delta T$$",
                    ),
                  },
                  {
                    type: "remark",
                    title: "Capacité thermique de l’eau",
                    content: normalizeRichText(
                      "La capacité thermique massique de l’eau liquide vaut environ $4{,}18\\ \\mathrm{kJ\\,kg^{-1}\\,K^{-1}}$.",
                    ),
                  },
                ],
              },
            ],
          },
        ],
      },
    };
  },
  // Variante MP2I « Bilan d’énergie pour un système thermodynamique » :
  // cours « Énergie échangée… » (8 parties) augmenté de la première partie
  // du chapitre « Premier principe. Bilans d’énergie », renumérotée en 9.
  "bilan-energie-systeme-thermodynamique": async () => {
    const energie = await import("./physique-energie-echangee");
    const firstPart = energie.PHYSIQUE_PREMIER_PRINCIPE_CONTENT.sections[0];
    return {
      content: {
        introduction: "",
        sections: [
          ...energie.PHYSIQUE_ENERGIE_ECHANGEE_CONTENT.sections,
          {
            ...firstPart,
            id: "9",
            subsections: firstPart.subsections.map((subsection, index) => ({
              ...subsection,
              id: `9.${index + 1}`,
            })),
          },
        ],
      },
    };
  },
  /* ---------------------------------------------------------------- */
  /* Chapitres des cours de physique MP et PSI                        */
  /* ---------------------------------------------------------------- */
  "changement-de-referentiel": async () => ({
    content: (await import("./physique-changement-referentiel"))
      .PHYSIQUE_CHANGEMENT_REFERENTIEL_CONTENT,
  }),
  "electromagnetisme-maxwell": async () => ({
    content: (await import("./physique-electromagnetisme-maxwell"))
      .PHYSIQUE_ELECTROMAGNETISME_MAXWELL_CONTENT,
  }),
  "ondes-electromagnetiques": async () => ({
    content: (await import("./physique-ondes-electromagnetiques"))
      .PHYSIQUE_ONDES_ELECTROMAGNETIQUES_CONTENT,
  }),
  "optique-ondulatoire": async () => ({
    content: (await import("./physique-optique-ondulatoire"))
      .PHYSIQUE_OPTIQUE_ONDULATOIRE_CONTENT,
  }),
  "mecanique-des-fluides": async () => ({
    content: (await import("./physique-mecanique-des-fluides"))
      .PHYSIQUE_MECANIQUE_DES_FLUIDES_CONTENT,
  }),
  "transferts-thermiques": async () => ({
    content: (await import("./physique-transferts-thermiques"))
      .PHYSIQUE_TRANSFERTS_THERMIQUES_CONTENT,
  }),
  "thermodynamique-avancee": async () => ({
    content: (await import("./physique-thermodynamique-avancee"))
      .PHYSIQUE_THERMODYNAMIQUE_AVANCEE_CONTENT,
  }),
  "physique-quantique-avancee": async () => ({
    content: (await import("./physique-physique-quantique-avancee"))
      .PHYSIQUE_PHYSIQUE_QUANTIQUE_AVANCEE_CONTENT,
  }),
  // Alias des chapitres MP / PSI vers les contenus riches déjà rédigés.
  "dynamique-solide": async () => ({
    content: (await import("./physique-mouvement-solide")).PHYSIQUE_MOUVEMENT_SOLIDE_CONTENT,
  }),
  "champ-force-centrale": async () => ({
    content: (await import("./physique-champ-central-conservatif"))
      .PHYSIQUE_CHAMP_CENTRAL_CONSERVATIF_CONTENT,
  }),
  "magnetostatique": async () => ({
    content: (await import("./physique-champ-magnetique")).PHYSIQUE_CHAMP_MAGNETIQUE_CONTENT,
  }),
  "induction-electromagnetique": async () => ({
    content: (await import("./physique-lois-induction")).PHYSIQUE_LOIS_INDUCTION_CONTENT,
  }),
  "ondes-mecaniques": async () => ({
    content: (await import("./physique-propagation-signal"))
      .PHYSIQUE_PROPAGATION_SIGNAL_CONTENT,
  }),
  oscillateurs: async () => ({
    content: (await import("./physique-oscillateurs")).PHYSIQUE_OSCILLATEURS_CONTENT,
  }),
  "premier-principe": async () => ({
    content: (await import("./physique-energie-echangee"))
      .PHYSIQUE_PREMIER_PRINCIPE_CONTENT,
  }),
  "deuxieme-principe": async () => ({
    content: (await import("./physique-deuxieme-principe"))
      .PHYSIQUE_DEUXIEME_PRINCIPE_CONTENT,
  }),
  "signaux-electriques": async () => ({
    content: (await import("./physique-signaux-arqs")).PHYSIQUE_SIGNAUX_ARQS_CONTENT,
  }),
  "circuits-premier-ordre": async () => ({
    content: (await import("./physique-circuits-premier-ordre"))
      .PHYSIQUE_CIRCUITS_PREMIER_ORDRE_CONTENT,
  }),
};


/** Contenu riche du chapitre, ou `null` pour les chapitres au format compact. */
export async function loadPhysiqueRichChapter(
  chapterId: string,
): Promise<MathsRichChapterContent | null> {
  const loader = RICH_CHAPTER_LOADERS[chapterId];
  if (!loader) return null;
  return (await loader()).content;
}
