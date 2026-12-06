/**
 * e3a-Polytech — annales écrites MP, MPI, PC et PSI.
 *
 * La page officielle regroupe les sessions dans des blocs <details>. Les
 * libellés changent selon les années :
 *   - 2026+ : un <p> par matière, lien « Sujet » ;
 *   - 2020-2025 : des <li> « Mathématiques MP : – » avec un lien « Sujet » ;
 *   - 2018-2019 : les liens portent directement le nom de la matière.
 *
 * Seuls les sujets sont conservés. Les rapports, corrigés, langues et
 * sciences industrielles sont ignorés.
 */

import * as cheerio from "cheerio";
import { cleanText, keyText, makeCandidate } from "./catalog.mjs";

export const E3A_PAGE = "https://www.e3a-polytech.fr/annales-et-rapport/";

const SUBJECT_RE = /\b(math|maths|mathematiques?|info|informatique|physique|phys|chimie|modelisation)\b/;
const REPORT_RE = /\b(rapport|corrige|compte rendu|correction)\b/;
const TRACK_HEADING_RE = /FILI[EÈ]RE\s+(MPI|MP|PSI|PC|TSI)/i;

function ownText($, element) {
  const clone = $(element).clone();
  clone.find("a, ul, ol").remove();
  return cleanText(clone.text());
}

function cleanSubjectLabel(value) {
  return cleanText(value)
    .replace(/^[\/\s:–—-]+/, "")
    .replace(/[\/\s:–—-]+$/, "")
    .trim();
}

function labelFromOwnText(own) {
  const withoutHeading = own.replace(/ANNALES\s+DE\s+LA\s+FILI[EÈ]RE\s+\w+/i, " ");
  const beforeColon = withoutHeading.split(":")[0];
  return cleanSubjectLabel(beforeColon);
}

function isSubjectAnchor(text) {
  const key = keyText(text);
  if (!key || REPORT_RE.test(key)) return false;
  return SUBJECT_RE.test(key);
}

export function parseE3aPage(html, { tracks, pageUrl = E3A_PAGE }) {
  const $ = cheerio.load(html);
  const candidates = [];

  // La page expose parfois deux blocs pour une même session (2018/2019) :
  // le second ne contient que des liens de rapports mutualisés. On garde le
  // premier bloc rencontré pour chaque année.
  const seenYears = new Set();

  $("details").each((_, details) => {
    const year = Number(cleanText($(details).find("summary").first().text()).match(/(20\d{2})/)?.[1]);
    if (!year || seenYears.has(year)) return;
    seenYears.add(year);

    const content = $(details).find(".wp-block-themeisle-blocks-accordion-item__content").first();
    if (!content.length) return;

    let track = null;

    content.find("p, li").each((__, element) => {
      const $element = $(element);
      const own = ownText($, element);
      const heading = own.match(TRACK_HEADING_RE);
      if (heading) {
        track = heading[1].toUpperCase();
      }
      if (!track || !tracks.includes(track) || track === "TSI") return;

      $element
        .find("a[href]")
        .filter((___, anchor) => {
          const closest = $(anchor).closest("p, li")[0];
          return closest === element;
        })
        .each((___, anchor) => {
          const href = $(anchor).attr("href");
          const anchorText = cleanText($(anchor).text());
          if (!href || !/\.pdf(?:$|\?)/i.test(href) || !anchorText) return;

          const key = keyText(anchorText);
          if (key !== "sujet" && !isSubjectAnchor(anchorText)) return;

          let label = key === "sujet" ? labelFromOwnText(own) : anchorText;
          if (!label || /^[\/\s:–—-]*$/.test(label)) label = anchorText;
          if (!label) return;

          let fileUrl;
          try {
            fileUrl = new URL(href, pageUrl).href;
          } catch {
            return;
          }

          const candidate = makeCandidate({
            school: "e3a",
            year,
            track,
            label,
            pageUrl,
            fileUrl,
            sourceRank: 0,
            sourceLabel: `e3a ${track} ${year}`,
          });
          if (!candidate) return;

          // Depuis 2020, l'épreuve de mathématiques e3a est l'épreuve A
          // (les fiches éditoriales et les sujets étoilés le confirment).
          if (year >= 2020 && candidate.subject === "Maths" && candidate.title === "Épreuve de mathématiques") {
            candidate.title = "Épreuve de mathématiques A";
            candidate.paperSlug = "maths-a";
          }

          candidates.push(candidate);
        });
    });
  });

  return candidates;
}

export async function discoverE3a(ctx) {
  ctx.log("  e3a : lecture de la page officielle…");
  const html = await ctx.fetchText(E3A_PAGE);
  const candidates = parseE3aPage(html, { tracks: ctx.tracks, pageUrl: E3A_PAGE });

  for (const track of ctx.tracks) {
    const count = candidates.filter((candidate) => candidate.track === track).length;
    if (!count) {
      throw new Error(`e3a ${track} : aucun sujet détecté (structure de page modifiée ?)`);
    }
    ctx.log(`  e3a ${track} : ${count} sujets`);
  }

  return candidates;
}
