#!/usr/bin/env node
/**
 * MEDIL — téléversement des livres de la bibliothèque vers R2.
 *
 * Source : tous les fichiers `.pdf` et `.djvu` du dossier `books/`.
 * Destination : bucket R2 `medil-files`, clés `books/<nom-du-fichier>`.
 *
 * L’API `/api/books/<slug>` lit ensuite ces objets avec `bucket.head()` puis
 * `bucket.get()` (plages HTTP incluses). Le catalogue `lib/content/book-library.ts`
 * doit référencer exactement les mêmes noms de fichiers.
 *
 * Usage :
 *   npm run upload:books -- --dry-run
 *   npm run upload:books
 *   npm run upload:books -- --force --concurrency=2
 *
 * Options :
 *   --dry-run          affiche les fichiers sans téléverser
 *   --force            réenvoie même si la taille distante correspond
 *   --concurrency=N    envois en parallèle (défaut : 2)
 *   --bucket=...       bucket R2 (défaut : R2_BUCKET ou medil-files)
 *   --help             affiche cette aide
 *
 * Variables d’environnement (lues aussi dans .env.seed et .env.local) :
 *   R2_ACCOUNT_ID (ou CLOUDFLARE_ACCOUNT_ID), R2_ACCESS_KEY_ID,
 *   R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_ENDPOINT (optionnel)
 */

import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BOOKS_DIR = path.join(ROOT, "books");
const KEY_PREFIX = "books/";
const DEFAULT_BUCKET = "medil-files";
const SUPPORTED_EXTENSIONS = new Set([".pdf", ".djvu"]);
const DEFAULT_CONCURRENCY = 2;

const CONTENT_TYPES = {
  ".pdf": "application/pdf",
  ".djvu": "image/vnd.djvu",
};

function fail(message) {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
}

function log(message) {
  console.log(message);
}

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
  return `${(bytes / (1024 * 1024)).toLocaleString("fr-FR", {
    maximumFractionDigits: 1,
  })} Mo`;
}

function parseArgs(argv) {
  const options = {
    dryRun: false,
    force: false,
    concurrency: DEFAULT_CONCURRENCY,
    bucket: null,
    help: false,
  };

  for (const raw of argv) {
    if (!raw.startsWith("--")) continue;
    const [name, inlineValue] = raw.slice(2).split("=", 2);

    switch (name) {
      case "dry-run":
        options.dryRun = true;
        break;
      case "force":
        options.force = true;
        break;
      case "help":
        options.help = true;
        break;
      case "concurrency": {
        const value = Number(inlineValue);
        if (!Number.isInteger(value) || value < 1 || value > 8) {
          throw new Error("--concurrency attend un entier entre 1 et 8.");
        }
        options.concurrency = value;
        break;
      }
      case "bucket":
        if (!inlineValue) throw new Error("--bucket attend un nom de bucket.");
        options.bucket = inlineValue;
        break;
      default:
        throw new Error(`Option inconnue : --${name}`);
    }
  }

  return options;
}

/** Charge .env.seed puis .env.local sans écraser l’environnement existant. */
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

function r2Config(bucketOverride) {
  const accountId = process.env.R2_ACCOUNT_ID || process.env.CLOUDFLARE_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const endpoint =
    process.env.R2_ENDPOINT ||
    (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : null);
  const bucket = bucketOverride || process.env.R2_BUCKET || DEFAULT_BUCKET;

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    throw new Error(
      "R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY et R2_ACCOUNT_ID (ou CLOUDFLARE_ACCOUNT_ID) " +
        "sont requis pour téléverser les livres. Renseigne .env.seed, ou lance avec --dry-run.",
    );
  }

  return { bucket, endpoint, accessKeyId, secretAccessKey };
}

function createS3Client(config) {
  return new S3Client({
    region: "auto",
    endpoint: config.endpoint,
    forcePathStyle: true,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });
}

async function listBooksOnDisk() {
  let entries;
  try {
    entries = await readdir(BOOKS_DIR, { withFileTypes: true });
  } catch (error) {
    throw new Error(`Dossier books/ illisible : ${error.message}`);
  }

  const files = [];
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const extension = path.extname(entry.name).toLowerCase();
    if (!SUPPORTED_EXTENSIONS.has(extension)) continue;
    const filePath = path.join(BOOKS_DIR, entry.name);
    const info = await stat(filePath);
    files.push({
      filename: entry.name,
      filePath,
      extension,
      size: info.size,
      key: `${KEY_PREFIX}${entry.name}`,
    });
  }

  files.sort((a, b) => a.filename.localeCompare(b.filename, "fr"));
  return files;
}

async function listUploadedBooks(s3, bucket) {
  const uploaded = new Map();
  let token;

  do {
    const response = await s3.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        Prefix: KEY_PREFIX,
        ContinuationToken: token,
      }),
    );

    for (const object of response.Contents ?? []) {
      if (object.Key) {
        uploaded.set(object.Key, { size: object.Size ?? -1 });
      }
    }

    token = response.IsTruncated ? response.NextContinuationToken : undefined;
  } while (token);

  return uploaded;
}

function encodeRfc5987(value) {
  return encodeURIComponent(value).replace(
    /['()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

function assertFileSignature(file, buffer) {
  if (file.extension === ".pdf") {
    if (buffer.subarray(0, 5).toString("latin1") !== "%PDF-") {
      throw new Error(`Signature PDF invalide : ${file.filename}`);
    }
    return;
  }
  if (buffer.subarray(0, 8).toString("latin1") !== "AT&TFORM") {
    throw new Error(`Signature DjVu invalide : ${file.filename}`);
  }
}

async function uploadBook(s3, bucket, file) {
  const buffer = await readFile(file.filePath);
  assertFileSignature(file, buffer);

  const filename = encodeRfc5987(file.filename);
  const asciiFallback = file.filename.replace(/[^\x20-\x7e]/g, "_").replace(/["\\]/g, "_");

  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: file.key,
      Body: buffer,
      ContentLength: buffer.length,
      ContentType: CONTENT_TYPES[file.extension],
      ContentDisposition: `inline; filename="${asciiFallback}"; filename*=UTF-8''${filename}`,
      CacheControl: "public, max-age=3600",
      Metadata: {
        "medil-kind": "book",
        "medil-filename": encodeURIComponent(file.filename),
      },
    }),
  );
}

async function mapLimit(items, concurrency, worker) {
  let index = 0;

  async function run() {
    while (index < items.length) {
      const current = items[index];
      index += 1;
      const ok = await worker(current);
      if (ok) {
        log(`  ✓ ${current.filename} (${formatSize(current.size)})`);
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => run()),
  );
}

async function main() {
  await loadEnvFiles();
  const options = parseArgs(process.argv.slice(2));

  if (options.help) {
    console.log(
      [
        "Usage : node scripts/upload-books.mjs [options]",
        "",
        "  --dry-run          affiche les fichiers sans téléverser",
        "  --force            réenvoie même si la taille distante correspond",
        "  --concurrency=N    envois en parallèle (défaut : 2)",
        "  --bucket=...       bucket R2 (défaut : R2_BUCKET ou medil-files)",
        "  --help             affiche cette aide",
      ].join("\n"),
    );
    return;
  }

  const files = await listBooksOnDisk();
  if (files.length === 0) {
    throw new Error("Aucun fichier .pdf ou .djvu trouvé dans books/.");
  }

  const totalSize = files.reduce((total, file) => total + file.size, 0);
  log(
    `\n▶ ${files.length} livre${files.length > 1 ? "s" : ""} dans books/ (${formatSize(totalSize)})`,
  );

  if (options.dryRun) {
    const bucket = options.bucket || process.env.R2_BUCKET || DEFAULT_BUCKET;
    for (const file of files) {
      log(`  • ${file.key} — ${formatSize(file.size)}`);
    }
    log(`\n✔ Simulation terminée (${bucket}). Aucun fichier envoyé.`);
    return;
  }

  const config = r2Config(options.bucket);
  const s3 = createS3Client(config);
  const uploaded = await listUploadedBooks(s3, config.bucket);

  const pending = [];
  const skipped = [];
  for (const file of files) {
    const remote = uploaded.get(file.key);
    if (remote && remote.size === file.size && !options.force) {
      skipped.push(file);
    } else {
      pending.push(file);
    }
  }

  log(
    `\n▶ Bucket ${config.bucket} : ${pending.length} à envoyer, ${skipped.length} déjà à jour`,
  );
  for (const file of skipped) {
    log(`  · ${file.key} (déjà présent, ${formatSize(file.size)})`);
  }

  const errors = [];
  if (pending.length > 0) {
    await mapLimit(pending, options.concurrency, async (file) => {
      try {
        await uploadBook(s3, config.bucket, file);
        return true;
      } catch (error) {
        const message = String(error?.message ?? error);
        errors.push({ filename: file.filename, message });
        console.error(`  ✖ ${file.filename} : ${message}`);
        return false;
      }
    });
  }

  if (errors.length > 0) {
    throw new Error(
      `${errors.length} fichier${errors.length > 1 ? "s" : ""} n’ont pas pu être téléversés.`,
    );
  }

  log(
    `\n✔ ${pending.length} livre${pending.length > 1 ? "s" : ""} téléversé${pending.length > 1 ? "s" : ""} ` +
      `sous ${KEY_PREFIX} dans ${config.bucket}.`,
  );
}

main().catch((error) => {
  fail(error?.stack ?? error?.message ?? String(error));
});
