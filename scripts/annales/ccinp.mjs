/**
 * CCINP — annales écrites MP, MPI, PC et PSI.
 *
 * Les pages officielles exposent une section « Épreuves écrites » par session.
 * Chaque ligne de matière contient un lien « Sujet » et un lien « Rapport » :
 * seuls les sujets nous intéressent.
 */

import * as cheerio from "cheerio";
import { cleanText, keyText, makeCandidate } from "./catalog.mjs";

export const CCINP_PAGES = {
  MP: "https://www.concours-commun-inp.fr/fr/epreuves/annales/annales-mp.html",
  MPI: "https://www.concours-commun-inp.fr/fr/epreuves/annales/annales-mpi.html",
  PC: "https://www.concours-commun-inp.fr/fr/epreuves/annales/annales-pc.html",
  PSI: "https://www.concours-commun-inp.fr/fr/epreuves/annales/annales-psi.html",
};

function subjectLabel(text) {
  // "Mathématiques 1 : Sujet Rapport" -> "Mathématiques 1".
  return cleanText(String(text ?? "").split(":")[0]);
}

export function parseCcinpPage(html, { track, pageUrl }) {
  const $ = cheerio.load(html);
  const candidates = [];
  let year = null;
  let written = false;

  $("h2, h3, h4, p").each((_, element) => {
    const tag = element.tagName.toLowerCase();
    const text = cleanText($(element).text());

    if (tag === "h2" || tag === "h3") {
      const session = text.match(/Session\s+(\d{4})/i);
      if (session) {
        year = Number(session[1]);
        written = false;
      } else if (/Sujets?\s+2003/i.test(text)) {
        year = null;
        written = false;
      }
      return;
    }

    if (tag === "h4") {
      written = /ecrites/i.test(keyText(text));
      return;
    }

    if (tag !== "p" || !written || !year) return;
    if (!$(element).find("a[href]").length) return;

    const label = subjectLabel(text);
    if (!label) return;

    const subjectLink = $(element)
      .find("a[href]")
      .filter((__, anchor) => keyText($(anchor).text()) === "sujet")
      .first();

    const href = subjectLink.attr("href");
    if (!href || href.startsWith("#")) return;

    let fileUrl;
    try {
      fileUrl = new URL(href, pageUrl).href;
    } catch {
      return;
    }

    const candidate = makeCandidate({
      school: "ccinp",
      year,
      track,
      label,
      pageUrl,
      fileUrl,
      sourceRank: 0,
      sourceLabel: `CCINP ${track} ${year}`,
    });
    if (candidate) candidates.push(candidate);
  });

  return candidates;
}

export async function discoverCcinp(ctx) {
  const all = [];
  for (const track of Object.keys(CCINP_PAGES)) {
    if (!ctx.tracks.includes(track)) continue;
    const pageUrl = CCINP_PAGES[track];
    ctx.log(`  CCINP ${track} : lecture de la page officielle…`);
    const html = await ctx.fetchText(pageUrl);
    const candidates = parseCcinpPage(html, { track, pageUrl });
    if (!candidates.length) {
      throw new Error(`CCINP ${track} : aucun sujet détecté (structure de page modifiée ?)`);
    }
    ctx.log(`  CCINP ${track} : ${candidates.length} sujets`);
    all.push(...candidates);
  }
  return all;
}
