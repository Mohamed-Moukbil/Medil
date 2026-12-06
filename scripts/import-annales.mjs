#!/usr/bin/env node
/**
 * MEDIL — import automatisé des annales officielles de concours.
 *
 * Sources : CCINP, Mines-Ponts, Centrale-Supélec, X/ENS et e3a.
 * Filières : MP, MPI, PC, PSI.
 * Matières : Maths, Physique (chimie et modélisation incluses), Informatique.
 *
 * Le script :
 *   1. découvre les sujets sur les pages officielles ;
 *   2. déduplique les épreuves mutualisées ;
 *   3. télécharge et valide chaque PDF (%PDF) ;
 *   4. le miroir dans le bucket public Supabase `papers`, sous une clé SHA-256 ;
 *   5. publie/met à jour la ligne `papers` avec l'URL publique.
 *
 * Usage :
 *   npm run import:annales -- --dry-run
 *   npm run import:annales -- --school=ccinp --year=2025
 *   npm run import:annales -- --track=MP --subject=Maths
 *   npm run import:annales
 *
 * Options :
 *   --dry-run              découvre et affiche, sans télécharger ni écrire
 *   --school=...           ccinp,mines,centrale,xens,e3a (défaut : toutes)
 *   --track=...            MP,MPI,PC,PSI (défaut : toutes)
 *   --subject=...          Maths,Physique,Informatique (défaut : toutes)
 *   --year=...             2024,2022-2026 (défaut : toutes)
 *   --limit=N              limite le nombre de sujets traités (test)
 *   --concurrency=N        téléchargements/upload parallèles (défaut : 4)
 *   --refresh              ignore le cache HTML/ZIP/PDF
 *   --report=chemin.json   écrit un rapport détaillé
 */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

import {
  BUCKET,
  SCHOOLS,
  SCHOOL_KEYS,
  SUBJECTS,
  TRACKS,
  allocateIds,
  candidateId,
  dedupeCandidates,
  naturalKey,
  parseSchoolList,
  parseSubjectList,
  parseTrackList,
  parseYearFilter,
  titleKey,
} from "./annales/catalog.mjs";
import {
  ROOT,
  cachePdfBuffer,
  ensureCacheDirs,
  extractPdfEntries,
  fetchPdf,
  fetchText,
  fetchZip,
  listZipEntries,
  mapLimit,
  readCachedPdf,
} from "./annales/net.mjs";
import { discoverCcinp } from "./annales/ccinp.mjs";
import { discoverCentrale } from "./annales/centrale.mjs";
import { discoverE3a } from "./annales/e3a.mjs";
import { discoverMines } from "./annales/mines.mjs";
import { discoverXens } from "./annales/xens.mjs";

const ADAPTERS = {
  ccinp: discoverCcinp,
  mines: discoverMines,
  centrale: discoverCentrale,
  xens: discoverXens,
  e3a: discoverE3a,
};

const DEFAULT_CONCURRENCY = 4;
const BATCH_SIZE = 150;
const REPORT_PATH = path.join(ROOT, ".cache", "annales", "last-import.json");

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function log(message) {
  console.log(message);
}

function parseArgs(argv) {
  const options = {
    dryRun: false,
    refresh: false,
    school: null,
    track: null,
    subject: null,
    year: null,
    limit: null,
    concurrency: DEFAULT_CONCURRENCY,
    report: null,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const raw = argv[index];
    if (!raw.startsWith("--")) continue;
    const [name, inlineValue] = raw.slice(2).split("=", 2);
    const takeValue = () => {
      if (inlineValue !== undefined) return inlineValue;
      const next = argv[index + 1];
      if (!next || next.startsWith("--")) return "";
      index += 1;
      return next;
    };

    switch (name) {
      case "dry-run":
        options.dryRun = true;
        break;
      case "refresh":
        options.refresh = true;
        break;
      case "school":
        options.school = takeValue();
        break;
      case "track":
        options.track = takeValue();
        break;
      case "subject":
        options.subject = takeValue();
        break;
      case "year":
        options.year = takeValue();
        break;
      case "limit": {
        const value = Number(takeValue());
        if (!Number.isInteger(value) || value <= 0) throw new Error("--limit doit être un entier positif.");
        options.limit = value;
        break;
      }
      case "concurrency": {
        const value = Number(takeValue());
        if (!Number.isInteger(value) || value <= 0) throw new Error("--concurrency doit être un entier positif.");
        options.concurrency = value;
        break;
      }
      case "report":
        options.report = takeValue();
        break;
      case "help":
        console.log(
          [
            "Usage : node scripts/import-annales.mjs [options]",
            "",
            "  --dry-run            découvre sans télécharger ni écrire",
            "  --school=...         ccinp,mines,centrale,xens,e3a",
            "  --track=...          MP,MPI,PC,PSI",
            "  --subject=...        Maths,Physique,Informatique",
            "  --year=...           2024,2022-2026",
            "  --limit=N            limite le nombre de sujets",
            "  --concurrency=N      parallélisme (défaut : 4)",
            "  --refresh            ignore le cache local",
            "  --report=chemin      rapport JSON détaillé",
          ].join("\n"),
        );
        process.exit(0);
        break;
      default:
        throw new Error(`Option inconnue : --${name}`);
    }
  }

  return options;
}

/** Charge .env.seed puis .env.local sans écraser l'environnement existant. */
async function loadEnvFiles() {
  for (const file of [".env.seed", ".env.local"]) {
    let source;
    try {
      source = await readFile(path.join(ROOT, file), "utf8");
    } catch {
      continue;
    }
    for (const line of source.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const match = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
      if (!match) continue;
      const [, key, rawValue] = match;
      if (process.env[key] !== undefined) continue;
      let value = rawValue.trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      process.env[key] = value;
    }
  }
}

function supabaseConfig() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  };
}

function createSupabase() {
  const { url, serviceKey } = supabaseConfig();
  if (!url || !serviceKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont requis pour écrire dans Supabase.",
    );
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function fetchExistingPapers(supabase) {
  const rows = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await supabase
      .from("papers")
      .select("id, school, year, subject, title, track, pdf_url, content, status")
      .order("id", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) throw new Error(`Lecture des sujets existants impossible : ${error.message}`);
    const page = data ?? [];
    rows.push(...page);
    if (page.length < pageSize) break;
    from += pageSize;
  }

  return rows;
}

function contentObject(value) {
  if (value && typeof value === "object" && !Array.isArray(value)) return value;
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
    } catch {
      // ignore
    }
  }
  return {};
}

function sourceOf(row) {
  const content = contentObject(row?.content);
  return content && typeof content.source === "object" ? content.source : null;
}

function sameSource(existingSource, candidate) {
  if (!existingSource) return false;
  if (candidate.fileUrl && existingSource.fileUrl === candidate.fileUrl) return true;
  if (
    candidate.archiveUrl &&
    existingSource.archiveUrl === candidate.archiveUrl &&
    existingSource.archiveEntry === candidate.archiveEntry
  ) {
    return true;
  }
  return false;
}

function publicUrlFor(supabaseUrl, key) {
  return `${String(supabaseUrl).replace(/\/+$/, "")}/storage/v1/object/public/${BUCKET}/${key}`;
}

function isCurrentPublicUrl(url, supabaseUrl) {
  if (!url) return false;
  try {
    const value = new URL(url);
    const base = new URL(supabaseUrl);
    return value.origin === base.origin && value.pathname.includes(`/storage/v1/object/public/${BUCKET}/`);
  } catch {
    return false;
  }
}

function chunk(items, size) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

async function upsertBatches(supabase, rows) {
  for (const batch of chunk(rows, BATCH_SIZE)) {
    const { error } = await supabase.from("papers").upsert(batch, { onConflict: "id" });
    if (error) throw new Error(`Écriture des sujets impossible : ${error.message}`);
  }
}

/**
 * Les fiches existantes ne reçoivent que `pdf_url` et `content.source` : un
 * `update` ciblé évite de réinsérer les colonnes éditoriales non fournies
 * (school, year, subject…), qui sont NOT NULL.
 */
async function updateBatches(supabase, rows) {
  await mapLimit(rows, 4, async (row) => {
    const { id, ...patch } = row;
    const { error } = await supabase.from("papers").update(patch).eq("id", id);
    if (error) throw new Error(`Mise à jour de ${id} impossible : ${error.message}`);
  });
}

function mergeContent(existingContent, source) {
  return {
    ...contentObject(existingContent),
    source,
  };
}

function buildSource(candidate, sha256Value, extra = {}) {
  const meta = candidate.schoolMeta;
  return {
    school: meta.name,
    provider: meta.provider,
    pageUrl: candidate.pageUrl,
    fileUrl: candidate.fileUrl ?? null,
    archiveUrl: candidate.archiveUrl ?? null,
    archiveEntry: candidate.archiveEntry ?? null,
    license: meta.license ?? null,
    licenseUrl: meta.licenseUrl ?? null,
    attribution: meta.attribution,
    sha256: sha256Value ?? null,
    mirrored: true,
    importedAt: new Date().toISOString(),
    ...extra,
  };
}

function sortCandidates(candidates) {
  return [...candidates].sort((a, b) => {
    const school = SCHOOL_KEYS.indexOf(a.school) - SCHOOL_KEYS.indexOf(b.school);
    if (school) return school;
    if (a.year !== b.year) return a.year - b.year;
    const track = TRACKS.indexOf(a.track) - TRACKS.indexOf(b.track);
    if (track) return track;
    const subject = SUBJECTS.indexOf(a.subject) - SUBJECTS.indexOf(b.subject);
    if (subject) return subject;
    return titleKey(a.title).localeCompare(titleKey(b.title), "fr");
  });
}

function summarizeBySchool(candidates) {
  const counts = {};
  for (const candidate of candidates) {
    counts[candidate.school] ??= { total: 0, byTrack: {}, bySubject: {} };
    counts[candidate.school].total += 1;
    counts[candidate.school].byTrack[candidate.track] = (counts[candidate.school].byTrack[candidate.track] ?? 0) + 1;
    counts[candidate.school].bySubject[candidate.subject] =
      (counts[candidate.school].bySubject[candidate.subject] ?? 0) + 1;
  }
  return counts;
}

function uniqueSourceCount(candidates) {
  const urls = new Set();
  for (const candidate of candidates) {
    if (candidate.fileUrl) urls.add(`url:${candidate.fileUrl}`);
    else if (candidate.archiveUrl && candidate.archiveEntry) urls.add(`zip:${candidate.archiveUrl}::${candidate.archiveEntry}`);
  }
  return urls.size;
}

async function discoverAll({ schools, tracks, subjects, yearFilter, refresh, concurrency }) {
  const ctx = {
    tracks,
    yearFilter,
    log,
    fetchText: (url, options = {}) => fetchText(url, { ...options, refresh }),
    fetchZip: (url, options = {}) => fetchZip(url, { ...options, refresh }),
    listZipEntries,
    concurrency,
  };

  const discovered = [];
  for (const school of schools) {
    log(`\n▶ ${SCHOOLS[school].name}`);
    const adapter = ADAPTERS[school];
    if (!adapter) throw new Error(`Adaptateur manquant pour ${school}.`);
    const candidates = await adapter(ctx);
    discovered.push(...candidates);
  }

  return discovered.filter(
    (candidate) => subjects.includes(candidate.subject) && yearFilter(candidate.year),
  );
}

async function downloadDirectPdfs(candidates, { refresh, concurrency }) {
  const urls = [...new Set(candidates.map((candidate) => candidate.fileUrl).filter(Boolean))];
  const results = new Map();
  let done = 0;

  await mapLimit(urls, concurrency, async (url) => {
    try {
      const buffer = await fetchPdf(url, { refresh });
      const cached = await cachePdfBuffer(buffer);
      results.set(url, cached);
    } catch (error) {
      results.set(url, { error: error.message });
    }
    done += 1;
    if (done % 25 === 0 || done === urls.length) {
      log(`    PDF directs : ${done}/${urls.length}`);
    }
  });

  return results;
}

async function extractMinesArchives(candidates, { refresh }) {
  const archives = [...new Set(candidates.map((candidate) => candidate.archiveUrl).filter(Boolean))];
  const results = new Map();

  for (const archiveUrl of archives) {
    const needed = new Set(
      candidates
        .filter((candidate) => candidate.archiveUrl === archiveUrl && candidate.archiveEntry)
        .map((candidate) => candidate.archiveEntry),
    );
    log(`    Mines : extraction de ${archiveUrl.split("/").pop()} (${needed.size} sujets)…`);
    const buffer = await fetchZip(archiveUrl, { refresh });
    const entries = await extractPdfEntries(buffer, { include: (entry) => needed.has(entry) });
    for (const entry of entries) {
      results.set(`${archiveUrl}::${entry.entry}`, entry);
    }
  }

  return results;
}

/** Liste les PDF déjà miroités pour ne pas les renvoyer à chaque relance. */
async function listMirroredPdfs(supabase, supabaseUrl) {
  const map = new Map();
  const pageSize = 1000;

  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabase.storage
      .from(BUCKET)
      .list("annales", { limit: pageSize, offset });
    if (error) throw new Error(`Lecture du bucket impossible : ${error.message}`);

    for (const object of data ?? []) {
      const match = /^([a-f0-9]{64})\.pdf$/i.exec(object.name);
      if (match) map.set(match[1].toLowerCase(), publicUrlFor(supabaseUrl, `annales/${object.name}`));
    }

    if (!data || data.length < pageSize) break;
  }

  return map;
}

async function uploadPdfs(supabase, shaPaths, shaToUrl, { concurrency, supabaseUrl }) {  const pending = [...shaPaths.entries()].filter(([sha]) => !shaToUrl.has(sha));
  let done = 0;

  await mapLimit(pending, concurrency, async ([sha, localPath]) => {
    const key = `annales/${sha}.pdf`;
    const buffer = await readCachedPdf(localPath);
    const { error } = await supabase.storage.from(BUCKET).upload(key, buffer, {
      contentType: "application/pdf",
      cacheControl: "31536000",
      upsert: true,
    });
    if (error) {
      const message = String(error.message ?? error);
      if (/quota|exceeded|maximum|too large|payload/i.test(message)) {
        const quotaError = new Error(`Stockage Supabase saturé ou PDF trop volumineux : ${message}`);
        quotaError.code = "STORAGE_QUOTA";
        throw quotaError;
      }
      throw new Error(`Upload ${key} impossible : ${message}`);
    }
    shaToUrl.set(sha, publicUrlFor(supabaseUrl, key));
    done += 1;
    if (done % 25 === 0 || done === pending.length) {
      log(`    Uploads : ${done}/${pending.length}`);
    }
  });

  return done;
}

function buildRows(items, { supabaseUrl, shaToUrl }) {
  const inserts = [];
  const updates = [];
  const skipped = [];

  for (const { candidate, existing, id } of items) {
    const previousSource = sourceOf(existing);
    let publicUrl = null;

    if (candidate.sha256 && shaToUrl.has(candidate.sha256)) {
      publicUrl = shaToUrl.get(candidate.sha256);
    } else if (
      existing?.pdf_url &&
      isCurrentPublicUrl(existing.pdf_url, supabaseUrl) &&
      sameSource(previousSource, candidate)
    ) {
      publicUrl = existing.pdf_url;
    }

    if (!publicUrl) {
      skipped.push({ id, candidate, reason: "PDF non téléchargé" });
      continue;
    }

    const source = buildSource(candidate, candidate.sha256 ?? previousSource?.sha256 ?? null);
    const content = mergeContent(existing?.content, source);

    if (existing) {
      updates.push({ id, pdf_url: publicUrl, content });
    } else {
      const meta = candidate.schoolMeta;
      inserts.push({
        id,
        school: meta.name,
        short: meta.short,
        year: candidate.year,
        subject: candidate.subject,
        title: candidate.title,
        track: candidate.track,
        duration: null,
        difficulty: null,
        parts: null,
        hot: false,
        correction: false,
        color: meta.color,
        pdf_url: publicUrl,
        content,
        status: "published",
        published_at: new Date().toISOString(),
      });
    }
  }

  return { inserts, updates, skipped };
}

async function writeReport(report, requestedPath) {
  const target = requestedPath ? path.resolve(ROOT, requestedPath) : REPORT_PATH;
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  return target;
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    fail(error.message);
  }

  await loadEnvFiles();
  await ensureCacheDirs();

  const schools = parseSchoolList(options.school);
  const tracks = parseTrackList(options.track);
  const subjects = parseSubjectList(options.subject);
  const yearFilter = parseYearFilter(options.year);

  log("MEDIL — import des annales");
  log(`  écoles : ${schools.map((school) => SCHOOLS[school].name).join(", ")}`);
  log(`  filières : ${tracks.join(", ")}`);
  log(`  matières : ${subjects.join(", ")}`);
  log(`  années : ${options.year ?? "toutes"}`);
  log(`  mode : ${options.dryRun ? "dry-run" : "écriture Supabase"}`);

  const { url: supabaseUrl, serviceKey } = supabaseConfig();
  let supabase = null;
  let existingRows = [];

  if (!options.dryRun) {
    if (!supabaseUrl || !serviceKey) {
      fail(
        "NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY sont requis. " +
          "Renseigne .env.seed ou lance avec --dry-run.",
      );
    }
    supabase = createSupabase();
    log("\n▶ Lecture des sujets déjà présents dans Supabase…");
    existingRows = await fetchExistingPapers(supabase);
    log(`  ${existingRows.length} lignes existantes`);
  } else if (supabaseUrl && serviceKey) {
    supabase = createSupabase();
    log("\n▶ Lecture des sujets déjà présents dans Supabase…");
    existingRows = await fetchExistingPapers(supabase);
    log(`  ${existingRows.length} lignes existantes`);
  } else {
    log("\n⚠ Pas de clé Supabase : le dry-run ne pourra pas montrer les correspondances.");
  }

  log("\n▶ Découverte des sujets officiels…");
  const discovered = await discoverAll({
    schools,
    tracks,
    subjects,
    yearFilter,
    refresh: options.refresh,
    concurrency: options.concurrency,
  });
  log(`\n  ${discovered.length} sujets découverts`);

  const { candidates: deduped, duplicates } = dedupeCandidates(discovered);
  let candidates = sortCandidates(deduped);
  log(`  ${duplicates.length} doublons de sources supprimés`);
  log(`  ${candidates.length} sujets uniques`);
  log(`  ${uniqueSourceCount(candidates)} fichiers source distincts`);

  if (options.limit) {
    candidates = candidates.slice(0, options.limit);
    log(`  limité à ${candidates.length} sujets`);
  }

  const { planned, matched } = allocateIds(candidates, existingRows);
  log(`  ${matched.length} fiches existantes à compléter`);
  log(`  ${planned.length} nouvelles fiches`);

  if (options.dryRun) {
    const bySchool = summarizeBySchool(candidates);
    for (const [school, counts] of Object.entries(bySchool)) {
      log(
        `  ${SCHOOLS[school].name} : ${counts.total} sujets (` +
          Object.entries(counts.byTrack)
            .map(([track, count]) => `${track} ${count}`)
            .join(", ") +
          ")",
      );
    }
    log("\nDry-run : aucun PDF téléchargé, aucune ligne écrite.");
    const report = {
      generatedAt: new Date().toISOString(),
      dryRun: true,
      filters: { schools, tracks, subjects, years: options.year, limit: options.limit },
      counts: {
        discovered: discovered.length,
        unique: candidates.length,
        duplicates: duplicates.length,
        matched: matched.length,
        planned: planned.length,
      },
      candidates: candidates.map((candidate) => ({
        key: naturalKey(candidate),
        id: candidateId(candidate),
        school: candidate.schoolMeta.name,
        year: candidate.year,
        track: candidate.track,
        subject: candidate.subject,
        title: candidate.title,
        pageUrl: candidate.pageUrl,
        fileUrl: candidate.fileUrl,
        archiveUrl: candidate.archiveUrl,
        archiveEntry: candidate.archiveEntry,
      })),
      duplicates: duplicates.map(({ key, winner, loser }) => ({
        key,
        kept: { title: winner.title, source: winner.fileUrl ?? winner.archiveEntry },
        dropped: { title: loser.title, source: loser.fileUrl ?? loser.archiveEntry },
      })),
    };
    const target = await writeReport(report, options.report);
    log(`Rapport : ${path.relative(ROOT, target)}`);
    return;
  }

  const items = [...matched, ...planned];
  log(`\n▶ Téléchargement et validation des PDF (${uniqueSourceCount(candidates)} fichiers)…`);

  const direct = await downloadDirectPdfs(candidates, {
    refresh: options.refresh,
    concurrency: options.concurrency,
  });
  const archives = await extractMinesArchives(candidates, { refresh: options.refresh });

  const shaPaths = new Map();
  const errors = [];

  for (const { candidate, id, existing } of items) {
    const previousSource = sourceOf(existing);

    if (
      existing?.pdf_url &&
      isCurrentPublicUrl(existing.pdf_url, supabaseUrl) &&
      sameSource(previousSource, candidate)
    ) {
      continue;
    }

    if (candidate.fileUrl) {
      const cached = direct.get(candidate.fileUrl);
      if (!cached || cached.error) {
        errors.push({ id, title: candidate.title, source: candidate.fileUrl, error: cached?.error ?? "PDF absent" });
        continue;
      }
      candidate.sha256 = cached.sha256;
      candidate.size = cached.size;
      shaPaths.set(cached.sha256, cached.path);
    } else if (candidate.archiveUrl && candidate.archiveEntry) {
      const entry = archives.get(`${candidate.archiveUrl}::${candidate.archiveEntry}`);
      if (!entry) {
        errors.push({
          id,
          title: candidate.title,
          source: `${candidate.archiveUrl}::${candidate.archiveEntry}`,
          error: "Entrée ZIP absente",
        });
        continue;
      }
      candidate.sha256 = entry.sha256;
      candidate.size = entry.size;
      shaPaths.set(entry.sha256, entry.path);
    } else {
      errors.push({ id, title: candidate.title, source: null, error: "Aucune source PDF" });
    }
  }

  if (errors.length) {
    log(`\n⚠ ${errors.length} PDF n’ont pas pu être récupérés :`);
    for (const error of errors.slice(0, 20)) {
      log(`  - ${error.title} (${error.id}) : ${error.error}`);
    }
    if (errors.length > 20) log(`  … et ${errors.length - 20} autres.`);
  }

  const shaToUrl = new Map();
  for (const row of existingRows) {
    const source = sourceOf(row);
    if (source?.sha256 && row.pdf_url && isCurrentPublicUrl(row.pdf_url, supabaseUrl)) {
      shaToUrl.set(source.sha256, row.pdf_url);
    }
  }

  try {
    const mirrored = await listMirroredPdfs(supabase, supabaseUrl);
    for (const [sha, url] of mirrored) shaToUrl.set(sha, url);
    if (mirrored.size) log(`  ${mirrored.size} PDF déjà présents dans Storage`);
  } catch (error) {
    log(`  ⚠ ${error.message}`);
  }

  log(`\n▶ Miroir Supabase Storage (${shaPaths.size} PDF uniques)…`);
  let uploaded = 0;
  try {
    uploaded = await uploadPdfs(supabase, shaPaths, shaToUrl, {
      concurrency: options.concurrency,
      supabaseUrl,
    });
  } catch (error) {
    if (error.code === "STORAGE_QUOTA") {
      fail(
        `${error.message}\n\n` +
          "Le quota du bucket `papers` est atteint. Les PDF déjà envoyés restent disponibles ; " +
          "relance le script après avoir augmenté le quota ou nettoyé le bucket.",
      );
    }
    throw error;
  }

  const { inserts, updates, skipped } = buildRows(items, { supabaseUrl, shaToUrl });
  for (const item of skipped) {
    errors.push({ id: item.id, title: item.candidate.title, source: null, error: item.reason });
  }

  log(`\n▶ Écriture Supabase : ${inserts.length} créations, ${updates.length} mises à jour…`);
  await upsertBatches(supabase, inserts);
  await updateBatches(supabase, updates);

  const report = {
    generatedAt: new Date().toISOString(),
    dryRun: false,
    filters: { schools, tracks, subjects, years: options.year, limit: options.limit },
    counts: {
      discovered: discovered.length,
      unique: candidates.length,
      duplicates: duplicates.length,
      matched: matched.length,
      planned: planned.length,
      uploaded,
      inserted: inserts.length,
      updated: updates.length,
      errors: errors.length,
    },
    errors,
    candidates: items.map(({ candidate, existing, id }) => ({
      key: naturalKey(candidate),
      id,
      existing: Boolean(existing),
      school: candidate.schoolMeta.name,
      year: candidate.year,
      track: candidate.track,
      subject: candidate.subject,
      title: candidate.title,
      fileUrl: candidate.fileUrl,
      archiveUrl: candidate.archiveUrl,
      archiveEntry: candidate.archiveEntry,
      sha256: candidate.sha256 ?? sourceOf(existing)?.sha256 ?? null,
      size: candidate.size ?? null,
      pdfUrl: candidate.sha256 ? shaToUrl.get(candidate.sha256) ?? null : existing?.pdf_url ?? null,
    })),
  };
  const target = await writeReport(report, options.report);
  log(`Rapport : ${path.relative(ROOT, target)}`);

  if (errors.length) {
    log(`\n✖ Import terminé avec ${errors.length} erreur(s).`);
    process.exitCode = 1;
  } else {
    log("\n✔ Import terminé.");
  }
}

main().catch((error) => {
  fail(error?.stack ?? error?.message ?? String(error));
});
