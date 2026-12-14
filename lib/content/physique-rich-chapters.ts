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
};

/** Contenu riche du chapitre, ou `null` pour les chapitres au format compact. */
export async function loadPhysiqueRichChapter(
  chapterId: string,
): Promise<MathsRichChapterContent | null> {
  const loader = RICH_CHAPTER_LOADERS[chapterId];
  if (!loader) return null;
  return (await loader()).content;
}
