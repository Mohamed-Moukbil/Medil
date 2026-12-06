/**
 * Centrale-Supélec — sujets écrits MP, MPI, PC et PSI.
 *
 * La page « Sujets & rapports » contient un onglet par filière. Dans chaque
 * onglet, un accordéon par matière liste les PDF année par année.
 */

import * as cheerio from "cheerio";
import { cleanText, makeCandidate, stripAccents } from "./catalog.mjs";

export const CENTRALE_PAGE = "https://www.concours-centrale-supelec.fr/sujets-rapports";

const TRACK_RE = /^(MP|MPI|PC|PSI)$/;

export function parseCentralePage(html, { tracks, pageUrl }) {
  const $ = cheerio.load(html);
  const panes = new Map();

  // Les onglets sont des <button data-bs-target="#tab-content-...">.
  $('button[data-bs-target^="#tab-content-"]').each((_, button) => {
    const track = stripAccents(cleanText($(button).text())).trim().toUpperCase();
    const target = $(button).attr("data-bs-target");
    if (!TRACK_RE.test(track) || !target) return;
    if (!panes.has(track)) panes.set(track, target.replace(/^#/, ""));
  });

  // Certaines versions de la page utilisent des ancres classiques.
  $('a[href^="#tab-content-"]').each((_, anchor) => {
    const track = stripAccents(cleanText($(anchor).text())).trim().toUpperCase();
    const href = $(anchor).attr("href");
    if (!TRACK_RE.test(track) || !href) return;
    if (!panes.has(track)) panes.set(track, href.slice(1));
  });

  const candidates = [];

  for (const track of tracks) {
    const paneId = panes.get(track);
    if (!paneId) continue;
    const pane = $(`#${paneId}`);
    if (!pane.length) continue;

    pane.find(".wrap-accordion-item").each((_, item) => {
      const header = $(item).find(".accordion-header").first();
      const title = cleanText(header.text());
      if (!title) return;

      const body = $(item).find(".accordion-collapse").first();
      if (!body.length) return;

      body.find('a[href*=".pdf"]').each((__, anchor) => {
        const yearMatch = cleanText($(anchor).text()).match(/(20\d{2})/);
        const href = $(anchor).attr("href");
        if (!yearMatch || !href) return;

        let fileUrl;
        try {
          fileUrl = new URL(href, pageUrl).href;
        } catch {
          return;
        }

        const candidate = makeCandidate({
          school: "centrale",
          year: Number(yearMatch[1]),
          track,
          label: title,
          pageUrl,
          fileUrl,
          sourceRank: 0,
          sourceLabel: `Centrale ${track} ${yearMatch[1]}`,
        });
        if (candidate) candidates.push(candidate);
      });
    });
  }

  return candidates;
}

export async function discoverCentrale(ctx) {
  ctx.log("  Centrale : lecture de la page officielle…");
  const html = await ctx.fetchText(CENTRALE_PAGE);
  const candidates = parseCentralePage(html, { tracks: ctx.tracks, pageUrl: CENTRALE_PAGE });

  for (const track of ctx.tracks) {
    const count = candidates.filter((candidate) => candidate.track === track).length;
    if (!count) {
      throw new Error(`Centrale ${track} : aucun sujet détecté (structure de page modifiée ?)`);
    }
    ctx.log(`  Centrale ${track} : ${count} sujets`);
  }

  return candidates;
}
