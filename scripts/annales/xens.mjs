/**
 * X/ENS — annales écrites MP, MPI et PC (tables Polytechnique) et PSI
 * (pagination ENS Paris-Saclay).
 *
 * Les tableaux X/ENS ont une colonne par année et une ligne par épreuve.
 * On ne garde que les liens dont le libellé est exactement « Sujet ».
 */

import * as cheerio from "cheerio";
import { cleanText, keyText, makeCandidate, titleKey } from "./catalog.mjs";

export const XENS_PAGE = "https://www.polytechnique.edu/admission-cycle-ingenieur/sujets-et-rapports";
export const ENS_PSI_PAGE =
  "https://ens-paris-saclay.fr/admission/concours/concours-pre-master/annales-concours-pre-master" +
  "?field_orientation_1c_target_id%5B285%5D=285&field_report_topic_target_id%5B266%5D=266";

const TABLE_TRACKS = ["MP", "MPI", "PC"];

function resolve(href, pageUrl) {
  try {
    return new URL(href, pageUrl).href;
  } catch {
    return null;
  }
}

export function parseXensPage(html, { tracks, pageUrl = XENS_PAGE }) {
  const $ = cheerio.load(html);
  const candidates = [];
  const tables = $("table").slice(0, TABLE_TRACKS.length);

  tables.each((tableIndex, table) => {
    const track = TABLE_TRACKS[tableIndex];
    if (!tracks.includes(track)) return;

    const rows = $(table).find("tr");
    const headerCells = rows.first().find("th,td");
    const years = [];

    headerCells.each((cellIndex, cell) => {
      if (cellIndex === 0) return;
      const match = cleanText($(cell).text()).match(/(20\d{2})/);
      years.push(match ? Number(match[1]) : null);
    });

    rows.slice(1).each((_, row) => {
      const cells = $(row).find("td");
      if (cells.length < 2) return;
      const label = cleanText(cells.first().text());
      if (!label) return;

      cells.each((cellIndex, cell) => {
        if (cellIndex === 0) return;
        const year = years[cellIndex - 1];
        if (!year) return;

        const subjectLink = $(cell)
          .find("a[href]")
          .filter((__, anchor) => keyText($(anchor).text()) === "sujet")
          .first();
        const href = subjectLink.attr("href");
        if (!href) return;

        const fileUrl = resolve(href, pageUrl);
        if (!fileUrl) return;

        const candidate = makeCandidate({
          school: "xens",
          year,
          track,
          label,
          pageUrl,
          fileUrl,
          sourceRank: 0,
          sourceLabel: `X/ENS ${track} ${year}`,
        });
        if (candidate) candidates.push(candidate);
      });
    });
  });

  return candidates;
}

function cloneForTrack(candidate, track) {
  return {
    ...candidate,
    track,
    sourceRank: candidate.sourceRank + 1,
    sourceLabel: `${candidate.sourceLabel ?? "X/ENS"} (sujet mutualisé)`,
  };
}

/**
 * Certaines épreuves mutualisées ne sont listées que dans un tableau. On
 * complète les filières concernées à partir du tableau qui expose le lien.
 */
export function completeSharedXens(candidates, { tracks }) {
  const byKey = new Map(candidates.map((candidate) => [titleKey(`${candidate.year}|${candidate.track}|${candidate.subject}|${candidate.title}`), candidate]));
  const additions = [];

  function find(track, year, subject, title) {
    return (
      candidates.find(
        (candidate) =>
          candidate.track === track &&
          candidate.year === year &&
          candidate.subject === subject &&
          titleKey(candidate.title) === titleKey(title),
      ) ?? null
    );
  }

  function add(track, source, title) {
    if (!tracks.includes(track) || !source) return;
    const key = titleKey(`${source.year}|${track}|${source.subject}|${title}`);
    if (byKey.has(key)) return;
    const candidate = { ...cloneForTrack(source, track), title };
    byKey.set(key, candidate);
    additions.push(candidate);
  }

  // Maths A et B sont communes MP/MPI depuis 2023. Le tableau MPI les liste
  // déjà, mais on complète si une session ne les expose que côté MP.
  if (tracks.includes("MPI")) {
    for (const year of [2023, 2024, 2025, 2026]) {
      add("MPI", find("MP", year, "Maths", "Épreuve de mathématiques A"), "Épreuve de mathématiques A");
      add("MPI", find("MP", year, "Maths", "Épreuve de mathématiques B"), "Épreuve de mathématiques B");
      // L'épreuve d'informatique A est explicitement « MP-MPI » dans les
      // fichiers officiels depuis 2023, même si le tableau MPI ne la répète
      // pas toujours.
      add("MPI", find("MP", year, "Informatique", "Épreuve d’informatique A"), "Épreuve d’informatique A");
    }
  }

  // Informatique B est commune MP/PC/PSI sur la période 2022-2026.
  if (tracks.includes("PC")) {
    for (const year of [2022, 2023, 2024, 2025, 2026]) {
      add("PC", find("MP", year, "Informatique", "Épreuve d’informatique B"), "Épreuve d’informatique B");
    }
  }
  if (tracks.includes("PSI")) {
    for (const year of [2022, 2023, 2024, 2025, 2026]) {
      const source =
        find("MP", year, "Informatique", "Épreuve d’informatique B") ??
        find("PC", year, "Informatique", "Épreuve d’informatique B");
      add("PSI", source, "Épreuve d’informatique B");
    }
  }

  return [...candidates, ...additions];
}

export function parseEnsPsiPage(html, { pageUrl }) {
  const $ = cheerio.load(html);
  const candidates = [];

  $(".annal-summary").each((_, element) => {
    const fullTitle = cleanText($(element).text());
    const parts = fullTitle.split(":");
    const label = cleanText(parts.length > 1 ? parts.slice(1).join(":") : fullTitle);
    if (!label) return;

    let href = $(element).nextAll('a[href$=".pdf"]').first().attr("href");
    if (!href) href = $(element).closest("article").find('a[href$=".pdf"]').first().attr("href");
    if (!href) return;

    const yearMatch = href.match(/(20\d{2})/);
    if (!yearMatch) return;
    const fileUrl = resolve(href, pageUrl);
    if (!fileUrl) return;

    // Le concours PSI de l'ENS Paris-Saclay reprend l'informatique B et les
    // mathématiques B du concours X/ENS, mais la page les nomme simplement
    // « Informatique » et « Mathématiques ».
    const labelKey = keyText(label);
    const normalizedLabel =
      labelKey === "informatique" || labelKey === "info"
        ? "Informatique B"
        : labelKey === "mathematiques" || labelKey === "mathematique" || labelKey === "maths"
          ? "Mathématiques B"
          : label;

    const candidate = makeCandidate({
      school: "xens",
      year: Number(yearMatch[1]),
      track: "PSI",
      label: normalizedLabel,
      pageUrl,
      fileUrl,
      sourceRank: 0,
      sourceLabel: `ENS Paris-Saclay PSI ${yearMatch[1]}`,
    });
    if (candidate) candidates.push(candidate);
  });

  return candidates;
}

export async function discoverXens(ctx) {
  ctx.log("  X/ENS : lecture du tableau Polytechnique…");
  const html = await ctx.fetchText(XENS_PAGE);
  let candidates = parseXensPage(html, { tracks: ctx.tracks, pageUrl: XENS_PAGE });

  const has = (track) => candidates.some((candidate) => candidate.track === track);
  for (const track of ctx.tracks.filter((track) => track !== "PSI")) {
    if (!has(track)) throw new Error(`X/ENS ${track} : aucun sujet détecté (structure de page modifiée ?)`);
  }

  if (ctx.tracks.includes("PSI")) {
    let psiCandidates = [];
    for (let page = 0; page <= 12; page += 1) {
      const pageUrl = `${ENS_PSI_PAGE}&page=${page}`;
      ctx.log(`  X/ENS PSI : page ENS ${page}…`);
      const pageHtml = await ctx.fetchText(pageUrl);
      const items = cheerio.load(pageHtml)(".annal-summary").length;
      if (!items) break;
      psiCandidates.push(...parseEnsPsiPage(pageHtml, { pageUrl }));
    }
    if (!psiCandidates.length) {
      throw new Error("X/ENS PSI : aucun sujet détecté sur la pagination ENS Paris-Saclay.");
    }
    ctx.log(`  X/ENS PSI : ${psiCandidates.length} sujets`);
    candidates.push(...psiCandidates);
  }

  candidates = completeSharedXens(candidates, { tracks: ctx.tracks });

  for (const track of ctx.tracks) {
    const count = candidates.filter((candidate) => candidate.track === track).length;
    if (!count) throw new Error(`X/ENS ${track} : aucun sujet détecté.`);
    ctx.log(`  X/ENS ${track} : ${count} sujets`);
  }

  return candidates;
}
