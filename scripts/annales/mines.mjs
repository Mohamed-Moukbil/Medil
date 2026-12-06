/**
 * Mines-Ponts (CCMP) — annales écrites MP, MPI, PC et PSI.
 *
 * Le site officiel publie une archive ZIP par session. Les noms de fichiers
 * sont suffisamment réguliers pour reconstituer filière, matière et numéro
 * d'épreuve, mais quelques épreuves sont mutualisées :
 *   - IPT / informatique pour tous : PC et PSI ;
 *   - informatique commune : MP, PC et PSI ;
 *   - informatique option MP : MP uniquement ;
 *   - informatique MPI : MPI uniquement.
 */

import * as cheerio from "cheerio";
import { cleanText, makeCandidate, stripAccents } from "./catalog.mjs";

export const MINES_PAGE = "https://concoursminesponts.fr/annales/";

const TRACKS = ["MP", "MPI", "PC", "PSI"];

const SKIP_RE =
  /\b(francais|philosophie|langues?|anglais|allemand|arabe|espagnol|italien|portugais|russe|chinois|si|sciences industrielles|dr|annexes|annexe|feuille|reponse|corrige|rapport|barre)\b/;

function normalizeEntry(entry) {
  const base = String(entry)
    .split("/")
    .pop()
    .replace(/\.pdf$/i, "");

  return stripAccents(base)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([a-z])([12])\b/gi, "$1 $2")
    .replace(/[^a-z0-9]+/gi, " ")
    .replace(/\b20\d{2}\b/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function findNumber(tokens) {
  if (tokens.includes("1")) return "1";
  if (tokens.includes("2")) return "2";
  return null;
}

function subjectOf(tokens) {
  if (tokens.some((token) => token === "info" || token === "informatique" || token === "ipt")) {
    return "Informatique";
  }
  if (tokens.some((token) => token.startsWith("math"))) return "Maths";
  if (
    tokens.some((token) => token === "physique" || token === "phys" || token === "chimie" || token === "chim") ||
    tokens.some((token) => token.startsWith("modelisation"))
  ) {
    return "Physique";
  }
  return null;
}

/**
 * Retourne les filières auxquelles appartient un fichier d'informatique.
 */
function infoTracks(key, tokens) {
  if (tokens.includes("ipt") || /info pour tous/.test(key)) return ["PC", "PSI"];
  if (/info(?:rmatique)? commune/.test(key)) return ["MP", "PC", "PSI"];
  if (tokens.includes("opt")) return ["MP"];

  const listed = TRACKS.filter((track) => tokens.includes(track.toLowerCase()));
  if (listed.length >= 2) return listed;
  if (listed.length === 1) return listed;

  // Les archives 2015-2022 nomment l'épreuve PC/PSI « IPT » et l'épreuve MP
  // « Info-MP ». Un fichier d'informatique sans filière est donc ambigu.
  return [];
}

/**
 * Transforme une entrée d'archive en un ou plusieurs sujets MEDIL.
 * Retourne [{ track, label }].
 */
export function classifyMinesEntry(entry, year) {
  const key = normalizeEntry(entry);
  if (!key) return [];

  const tokens = key.split(" ");
  if (SKIP_RE.test(key)) return [];
  if (!year || !tokens.includes(String(year))) {
    // Certaines archives ne répètent pas l'année dans le nom du fichier
    // (2023+), d'autres le font. On ne rejette que si une autre année est
    // explicitement présente.
    const otherYear = tokens.find((token) => /^20\d{2}$/.test(token) && Number(token) !== year);
    if (otherYear) return [];
  }

  const subject = subjectOf(tokens);
  if (!subject) return [];

  const number = findNumber(tokens);
  const labels = [];

  if (subject === "Informatique") {
    const tracks = infoTracks(key, tokens);
    if (!tracks.length) return [];

    if (tokens.includes("mpi")) {
      labels.push({ track: "MPI", label: `Informatique${number ? ` ${number}` : ""}` });
    } else if (tracks.length > 1) {
      for (const track of tracks) labels.push({ track, label: "Informatique" });
    } else if (tokens.includes("mp") || tokens.includes("opt")) {
      labels.push({ track: "MP", label: "Informatique option MP" });
    } else {
      labels.push({ track: tracks[0], label: "Informatique" });
    }
  } else if (subject === "Maths") {
    const track = TRACKS.find((item) => tokens.includes(item.toLowerCase()));
    if (!track) return [];
    labels.push({ track, label: `Mathématiques${number ? ` ${number}` : ""}` });
  } else {
    const track = TRACKS.find((item) => tokens.includes(item.toLowerCase()));
    if (!track) return [];

    if (tokens.some((token) => token.startsWith("modelisation"))) {
      labels.push({ track, label: `Modélisation${number ? ` ${number}` : ""}` });
    } else if (tokens.includes("chimie") || tokens.includes("chim")) {
      if (tokens.includes("physique") || tokens.includes("phys")) {
        labels.push({ track, label: `Physique-Chimie${number ? ` ${number}` : ""}` });
      } else {
        labels.push({ track, label: `Chimie${number ? ` ${number}` : ""}` });
      }
    } else {
      labels.push({ track, label: `Physique${number ? ` ${number}` : ""}` });
    }
  }

  return labels;
}

export function parseMinesIndex(html, { pageUrl = MINES_PAGE } = {}) {
  const $ = cheerio.load(html);
  const archives = new Map();

  $('a[href$=".zip"], a[href*=".zip?"]').each((_, anchor) => {
    const href = $(anchor).attr("href");
    if (!href) return;
    const text = cleanText($(anchor).text());
    const yearMatch = text.match(/(20\d{2})/);
    if (!yearMatch) return;
    const year = Number(yearMatch[1]);

    let url;
    try {
      url = new URL(href, pageUrl).href;
    } catch {
      return;
    }

    // La page 2026 expose aussi des archives partielles sans année dans le
    // libellé : on ne retient que les liens explicitement datés.
    if (!archives.has(year)) archives.set(year, url);
  });

  return archives;
}

export async function discoverMines(ctx) {
  ctx.log("  Mines-Ponts : lecture de la page officielle…");
  const html = await ctx.fetchText(MINES_PAGE);
  const archives = parseMinesIndex(html, { pageUrl: MINES_PAGE });
  if (!archives.size) {
    throw new Error("Mines-Ponts : aucune archive ZIP détectée (structure de page modifiée ?)");
  }

  const candidates = [];

  for (const year of [...archives.keys()].sort((a, b) => a - b)) {
    if (!ctx.yearFilter(year)) continue;
    const archiveUrl = archives.get(year);
    ctx.log(`  Mines-Ponts ${year} : téléchargement de l’archive…`);
    const buffer = await ctx.fetchZip(archiveUrl);
    const entries = ctx.listZipEntries(buffer);

    let count = 0;
    for (const file of entries) {
      const entry = typeof file === "string" ? file : file.entry;
      for (const { track, label } of classifyMinesEntry(entry, year)) {
        if (!ctx.tracks.includes(track)) continue;
        const candidate = makeCandidate({
          school: "mines",
          year,
          track,
          label,
          pageUrl: MINES_PAGE,
          archiveUrl,
          archiveEntry: entry,
          sourceRank: 0,
          sourceLabel: `Mines-Ponts ${track} ${year}`,
        });
        if (candidate) {
          candidates.push(candidate);
          count += 1;
        }
      }
    }

    if (!count) {
      throw new Error(`Mines-Ponts ${year} : aucun sujet détecté dans l’archive.`);
    }
    ctx.log(`  Mines-Ponts ${year} : ${count} sujets`);
  }

  return candidates;
}
