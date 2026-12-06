/**
 * Accès réseau et cache local pour l'import des annales.
 *
 * Toutes les archives et pages téléchargées sont conservées dans .cache/ pour
 * que les relances soient rapides et ne martèlent pas les sites officiels.
 */

import { createHash } from "node:crypto";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const CACHE_DIR = path.join(ROOT, ".cache", "annales");
const SOURCE_DIR = path.join(CACHE_DIR, "sources");
const PDF_DIR = path.join(CACHE_DIR, "downloads");

const USER_AGENT =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) " +
  "Chrome/131.0.0.0 Safari/537.36 MEDIL-Annales/1.0";

export function sha1(value) {
  return createHash("sha1").update(value).digest("hex");
}

export function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

export async function ensureCacheDirs() {
  await Promise.all([
    mkdir(SOURCE_DIR, { recursive: true }),
    mkdir(PDF_DIR, { recursive: true }),
  ]);
}

async function exists(file) {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, { timeout = 60_000, retries = 2, accept = "*/*" } = {}) {
  let lastError = null;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url, {
        redirect: "follow",
        headers: {
          "user-agent": USER_AGENT,
          accept,
          "accept-language": "fr-FR,fr;q=0.9,en;q=0.6",
        },
        signal: AbortSignal.timeout(timeout),
      });

      if (!response.ok) {
        const error = new Error(`HTTP ${response.status} ${response.statusText} — ${url}`);
        error.status = response.status;
        if (response.status >= 500 || response.status === 429) {
          lastError = error;
          await sleep(800 * (attempt + 1));
          continue;
        }
        throw error;
      }

      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
      if (error?.status && error.status < 500 && error.status !== 429) throw error;
      if (attempt < retries) await sleep(800 * (attempt + 1));
    }
  }

  throw lastError;
}

async function cachedFetch(url, { extension, refresh = false, timeout, retries, accept } = {}) {
  await ensureCacheDirs();
  const cacheFile = path.join(SOURCE_DIR, `${sha1(url)}.${extension}`);

  if (!refresh && (await exists(cacheFile))) {
    return readFile(cacheFile);
  }

  const buffer = await fetchWithRetry(url, { timeout, retries, accept });
  await writeFile(cacheFile, buffer);
  return buffer;
}

export async function fetchText(url, options = {}) {
  const buffer = await cachedFetch(url, {
    ...options,
    extension: "html",
    accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  });
  return buffer.toString("utf8");
}

export async function fetchZip(url, options = {}) {
  const buffer = await cachedFetch(url, {
    ...options,
    extension: "zip",
    accept: "application/zip,application/octet-stream,*/*",
    timeout: options.timeout ?? 120_000,
  });
  if (buffer.length < 4 || buffer[0] !== 0x50 || buffer[1] !== 0x4b) {
    throw new Error(`Archive ZIP invalide : ${url}`);
  }
  return buffer;
}

export function isPdf(buffer) {
  if (!buffer || buffer.length < 5) return false;
  const head = buffer.subarray(0, Math.min(buffer.length, 2048)).toString("latin1");
  return head.includes("%PDF-");
}

export async function fetchPdf(url, options = {}) {
  const buffer = await cachedFetch(url, {
    ...options,
    extension: "pdf",
    accept: "application/pdf,application/octet-stream,*/*",
  });
  if (!isPdf(buffer)) throw new Error(`Le fichier n’est pas un PDF : ${url}`);
  return buffer;
}

/**
 * Décompresse une archive et met les PDF extraits dans le cache.
 * Retourne [{ entry, path, sha256, size }].
 */
export async function extractPdfEntries(zipBuffer, { onProgress, include } = {}) {
  await ensureCacheDirs();
  const files = unzipSync(new Uint8Array(zipBuffer));
  const entries = [];

  for (const [entry, bytes] of Object.entries(files)) {
    if (!/\.pdf$/i.test(entry)) continue;
    if (/(^|\/)(__MACOSX|\._)/.test(entry)) continue;
    if (include && !include(entry)) continue;
    const buffer = Buffer.from(bytes);
    if (!isPdf(buffer)) continue;

    const hash = sha256(buffer);
    const localPath = path.join(PDF_DIR, `${hash}.pdf`);
    if (!(await exists(localPath))) await writeFile(localPath, buffer);

    entries.push({ entry, path: localPath, sha256: hash, size: buffer.length });
    onProgress?.(entry, entries.length);
  }

  return entries;
}

export async function readCachedPdf(localPath) {
  const buffer = await readFile(localPath);
  if (!isPdf(buffer)) throw new Error(`PDF en cache invalide : ${localPath}`);
  return buffer;
}

/** Copie un PDF déjà téléchargé dans le cache content-addressed. */
export async function cachePdfBuffer(buffer) {
  await ensureCacheDirs();
  if (!isPdf(buffer)) throw new Error("Le fichier n’est pas un PDF.");
  const hash = sha256(buffer);
  const localPath = path.join(PDF_DIR, `${hash}.pdf`);
  if (!(await exists(localPath))) await writeFile(localPath, buffer);
  return { sha256: hash, path: localPath, size: buffer.length };
}

/** Liste les PDF d'une archive sans les extraire sur disque. */
export function listZipEntries(zipBuffer) {
  const files = unzipSync(new Uint8Array(zipBuffer));
  return Object.entries(files)
    .filter(([entry]) => /\.pdf$/i.test(entry) && !/(^|\/)(__MACOSX|\._)/.test(entry))
    .map(([entry, bytes]) => ({ entry, size: bytes.length }));
}

export async function mapLimit(items, limit, mapper) {
  const results = new Array(items.length);
  let cursor = 0;

  async function worker() {
    while (true) {
      const index = cursor;
      cursor += 1;
      if (index >= items.length) return;
      results[index] = await mapper(items[index], index);
    }
  }

  const workers = Array.from({ length: Math.min(Math.max(1, limit), items.length || 1) }, worker);
  await Promise.all(workers);
  return results;
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 o";
  const units = ["o", "Ko", "Mo", "Go"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}
