/**
 * Icônes locales des sites référencés dans la bibliothèque de ressources.
 *
 * Chaque fichier est un PNG carré de 64 px stocké dans
 * `public/resources/icons/<slug>.png`. Les domaines sans favicon exploitable
 * (bourrigan.fr, cpgedupuydelome.fr) ne figurent pas dans la liste et
 * retombent sur l’icône de leur rayon.
 */
const RESOURCE_ICON_SLUGS = new Set<string>([
  "alain.troesch.free.fr",
  "ankiweb.net",
  "bibmath.net",
  "cahier-de-prepa.fr",
  "ccinp.org",
  "christophebertault.fr",
  "concours-centrale-supelec.fr",
  "concoursminesponts.fr",
  "cpge-paradise.com",
  "crous-paris.fr",
  "desmos.com",
  "doc-solus.fr",
  "e3a-polytech.fr",
  "education.gouv.fr",
  "egpc.fr",
  "etudiant.gouv.fr",
  "exo7.emath.fr",
  "fabricenativel.github.io",
  "falstad.com",
  "france-ioi.org",
  "geogebra.org",
  "github.com-cpge-itc",
  "git-scm.com",
  "interstices.info",
  "joly415.perso.math.cnrs.fr",
  "kezako.unisciel.fr",
  "kholle.com",
  "kxs.fr",
  "marcdefalco.github.io",
  "mathovore.fr",
  "mathprepa.fr",
  "maths-france.fr",
  "messervices.etudiant.gouv.fr",
  "michel.quercia.free.fr",
  "mp2i-info.github.io",
  "onisep.fr",
  "open.kattis.com",
  "ostralo.net",
  "overleaf.com",
  "parcoursup.gouv.fr",
  "phet.colorado.edu",
  "phychemia.com",
  "phymain.unisciel.fr",
  "prepa.psi.free.fr",
  "prepas.org",
  "prologin.org",
  "python.antoinepernot.fr",
  "scei-concours.fr",
  "sql.sh",
  "sumatrapdfreader.org",
  "thonny.org",
  "touteslesmaths.fr",
  "tout-pour-cpgerer.com",
  "trouverunlogement.lescrous.fr",
  "try.ocamlpro.com",
  "unisciel.fr",
  "ups-cpge.fr",
  "vrohart.e-monsite.com",
  "wikiprepa.fr",
  "wolframalpha.com",
  "xournalpp.github.io",
  "zotero.org",
]);

export function resourceIconSlug(domain: string) {
  return domain
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Chemin public de l’icône d’un domaine, ou `null` si aucune n’est fournie. */
export function getResourceIcon(domain: string): string | null {
  const slug = resourceIconSlug(domain);
  return RESOURCE_ICON_SLUGS.has(slug) ? `/resources/icons/${slug}.png` : null;
}
