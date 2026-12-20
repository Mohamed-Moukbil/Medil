import type { R2Bucket } from "@cloudflare/workers-types";
import { getFilesBucket } from "@/lib/db";
import { getEnvVar } from "@/lib/env";
import {
  getLocalBookBySlug,
  type BookFormat,
  type LocalBook,
} from "@/lib/content/book-library";
import { parseByteRange } from "@/lib/books/byte-range";

/**
 * Lecture et téléchargement des livres de la bibliothèque Medil.
 *
 * Route : `/api/books/<slug>` (le slug est validé contre le catalogue, jamais
 * utilisé comme nom de fichier arbitraire).
 *
 * — En développement (`next dev`), le fichier est lu dans `books/` en flux,
 *   avec prise en charge des requêtes `Range` pour le visionnage PDF.
 * — En production (Cloudflare Workers), le fichier est lu dans le bucket R2
 *   `FILES`, sous la clé `books/<nom-du-fichier>`, également en flux et avec
 *   les plages HTTP.
 * — Si `BOOKS_PUBLIC_URL` est défini, on redirige vers
 *   `<BOOKS_PUBLIC_URL>/books/<nom-du-fichier>` pour déléguer le transfert au
 *   domaine public.
 *
 * `?download=1` force l’enregistrement (`Content-Disposition: attachment`).
 */

export const dynamic = "force-dynamic";

const BOOKS_PREFIX = "books/";

const CONTENT_TYPES: Record<BookFormat, string> = {
  pdf: "application/pdf",
  djvu: "image/vnd.djvu",
};

const TEXT_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store",
} as const;

function textResponse(message: string, status: number, extraHeaders: HeadersInit = {}) {
  return new Response(message, {
    status,
    headers: { ...TEXT_HEADERS, ...extraHeaders },
  });
}

function notFound() {
  return textResponse("Livre introuvable dans la bibliothèque.", 404);
}

function unavailable() {
  return textResponse(
    "La bibliothèque n’est pas disponible pour le moment (stockage non configuré).",
    503,
  );
}

function encodeRfc5987(value: string) {
  return encodeURIComponent(value).replace(
    /['()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

function contentDisposition(book: LocalBook, download: boolean) {
  const extension = book.format === "djvu" ? "djvu" : "pdf";
  const filename = `${book.slug}.${extension}`;
  const asciiFallback = filename.replace(/[^\x20-\x7e]/g, "_").replace(/["\\]/g, "_");
  return `${download ? "attachment" : "inline"}; filename="${asciiFallback}"; filename*=UTF-8''${encodeRfc5987(filename)}`;
}

function baseHeaders(book: LocalBook, download: boolean) {
  const headers = new Headers();
  headers.set("Content-Type", CONTENT_TYPES[book.format]);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Disposition", contentDisposition(book, download));
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
  return headers;
}

function rangeNotSatisfiable(totalSize: number) {
  return new Response(null, {
    status: 416,
    headers: {
      "Content-Range": `bytes */${totalSize}`,
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store",
    },
  });
}

async function serveFromBucket(
  request: Request,
  bucket: R2Bucket,
  book: LocalBook,
  download: boolean,
) {
  const key = `${BOOKS_PREFIX}${book.filename}`;
  const head = await bucket.head(key);
  if (!head) {
    return textResponse(
      "Le fichier de ce livre n’a pas encore été téléversé dans le stockage.",
      404,
    );
  }

  const totalSize = head.size;
  const range = parseByteRange(request.headers.get("range"), totalSize);
  if (range === "invalid") return rangeNotSatisfiable(totalSize);

  const headers = baseHeaders(book, download);
  const isHead = request.method === "HEAD";

  if (!range) {
    headers.set("Content-Length", String(totalSize));
    if (isHead) return new Response(null, { status: 200, headers });

    const object = await bucket.get(key);
    if (!object) return notFound();
    return new Response(object.body as unknown as BodyInit, { status: 200, headers });
  }

  const length = range.end - range.start + 1;
  headers.set("Content-Length", String(length));
  headers.set("Content-Range", `bytes ${range.start}-${range.end}/${totalSize}`);
  if (isHead) return new Response(null, { status: 206, headers });

  const object = await bucket.get(key, {
    range: { offset: range.start, length },
  });
  if (!object) return notFound();
  return new Response(object.body as unknown as BodyInit, { status: 206, headers });
}

async function serveFromDisk(
  request: Request,
  book: LocalBook,
  download: boolean,
) {
  // Imports dynamiques : ce chemin n’est exécuté qu’en développement, hors du
  // runtime Cloudflare Workers qui ne fournit pas le système de fichiers.
  const [{ createReadStream }, { stat }, path, { Readable }] = await Promise.all([
    import("node:fs"),
    import("node:fs/promises"),
    import("node:path"),
    import("node:stream"),
  ]);

  const filePath = path.join(process.cwd(), "books", book.filename);

  let info;
  try {
    info = await stat(filePath);
  } catch {
    return textResponse(
      "Le fichier de ce livre est absent du dossier books/.",
      404,
    );
  }
  if (!info.isFile()) {
    return textResponse("Le fichier de ce livre est introuvable.", 404);
  }

  const totalSize = info.size;
  const range = parseByteRange(request.headers.get("range"), totalSize);
  if (range === "invalid") return rangeNotSatisfiable(totalSize);

  const headers = baseHeaders(book, download);
  const isHead = request.method === "HEAD";

  if (!range) {
    headers.set("Content-Length", String(totalSize));
    if (isHead) return new Response(null, { status: 200, headers });

    const stream = Readable.toWeb(createReadStream(filePath)) as unknown as BodyInit;
    return new Response(stream, { status: 200, headers });
  }

  const length = range.end - range.start + 1;
  headers.set("Content-Length", String(length));
  headers.set("Content-Range", `bytes ${range.start}-${range.end}/${totalSize}`);
  if (isHead) return new Response(null, { status: 206, headers });

  const stream = Readable.toWeb(
    createReadStream(filePath, { start: range.start, end: range.end }),
  ) as unknown as BodyInit;
  return new Response(stream, { status: 206, headers });
}

function publicUrlRedirect(book: LocalBook, publicBaseUrl: string) {
  const base = publicBaseUrl.replace(/\/+$/, "");
  const filename = encodeURIComponent(book.filename);
  const target = `${base}/${BOOKS_PREFIX}${filename}`;
  return new Response(null, {
    status: 302,
    headers: {
      Location: target,
      "Cache-Control": "public, max-age=300",
    },
  });
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  return handleBookRequest(request, params);
}

export async function HEAD(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  return handleBookRequest(request, params);
}

async function handleBookRequest(
  request: Request,
  paramsPromise: Promise<{ slug: string }>,
) {
  const { slug } = await paramsPromise;
  const book = getLocalBookBySlug(slug);
  if (!book) return notFound();

  const url = new URL(request.url);
  const download = url.searchParams.get("download") === "1";

  // 1. Redirection optionnelle vers un domaine public (ex. R2 public).
  const publicBaseUrl = await getEnvVar("BOOKS_PUBLIC_URL");
  if (publicBaseUrl) return publicUrlRedirect(book, publicBaseUrl);

  // 2. En développement, on sert directement les fichiers du dossier local
  //    `books/` (les bindings R2 locaux d’OpenNext peuvent rester vides).
  if (process.env.NODE_ENV !== "production") {
    return serveFromDisk(request, book, download);
  }

  // 3. En production, le bucket R2 `FILES` est la source de vérité.
  let bucket: R2Bucket | null = null;
  try {
    bucket = await getFilesBucket();
  } catch {
    bucket = null;
  }
  if (!bucket) return unavailable();

  return serveFromBucket(request, bucket, book, download);
}
