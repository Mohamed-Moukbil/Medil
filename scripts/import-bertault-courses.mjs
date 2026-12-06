#!/usr/bin/env node
/**
 * Importe le sommaire des cours de Christophe Bertault (MPSI, lycée Henri-IV).
 *
 * Le site de l'auteur expose un PDF de cours, un PDF d'exercices et un PDF
 * d'indications par chapitre. On ne recopie pas les fichiers : l'application
 * pointe vers les PDF hébergés par l'auteur, et ce script ne conserve que le
 * sommaire, les URL et le nombre de pages du cours.
 *
 * Usage :
 *   node scripts/import-bertault-courses.mjs
 */

import fs from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";

const SOURCE_URL = "https://christophebertault.fr/cours-et-exercices/";
const OUTPUT = path.join(process.cwd(), "lib/content/bertault-courses.json");
const USER_AGENT = "MEDIL/2.0 (+https://medil.fr)";

function normalizeText(value) {
  return value.replace(/\s+/g, " ").trim();
}

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function documentKind(url) {
  const filename = decodeURIComponent(new URL(url).pathname.split("/").pop() ?? "");
  if (/^Cours\b/i.test(filename)) return "course";
  if (/^Exercices\s+indications\b/i.test(filename)) return "hints";
  if (/^Exercices\b/i.test(filename)) return "exercises";
  return null;
}

const DOCUMENT_LABELS = {
  course: "Cours",
  exercises: "Exercices",
  hints: "Indications",
};

function normalizeDocumentUrl(url) {
  const parsed = new URL(url);
  // Le site de l'auteur est servi en HTTPS : on évite un lien HTTP depuis
  // une page HTTPS. Les PDF restent hébergés chez lui.
  if (parsed.hostname === "christophebertault.fr") parsed.protocol = "https:";
  return parsed.toString();
}

function countPdfPages(buffer) {
  const content = buffer.toString("latin1");
  const counts = [...content.matchAll(/\/Count\s+(\d+)/g)].map((match) => Number(match[1]));
  return counts.length ? Math.max(...counts) : null;
}

async function downloadPageCount(url) {
  const response = await fetch(url, { headers: { "user-agent": USER_AGENT } });
  if (!response.ok) throw new Error(`HTTP ${response.status} pour ${url}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  return countPdfPages(buffer);
}

async function fetchHtml() {
  const response = await fetch(SOURCE_URL, { headers: { "user-agent": USER_AGENT } });
  if (!response.ok) throw new Error(`HTTP ${response.status} pour ${SOURCE_URL}`);
  return response.text();
}

async function main() {
  const html = await fetchHtml();
  const $ = cheerio.load(html);
  const chapters = [];

  $("p").each((_, element) => {
    const strong = normalizeText($(element).find("strong").first().text());
    const match = strong.match(/^Chapitre\s+(transversal|\d+)\s*[–-]\s*(.+)$/);
    if (!match) return;

    const [, rawNumber, title] = match;
    const documents = [];
    const seen = new Set();

    $(element)
      .find("a[href$='.pdf']")
      .each((__, link) => {
        const url = normalizeDocumentUrl($(link).attr("href"));
        const kind = documentKind(url);
        if (!kind || seen.has(kind)) return;
        seen.add(kind);
        documents.push({
          kind,
          label: DOCUMENT_LABELS[kind],
          url,
        });
      });

    if (!documents.some((document) => document.kind === "course")) return;

    chapters.push({
      id: slugify(title),
      number: rawNumber === "transversal" ? null : Number(rawNumber),
      eyebrow: rawNumber === "transversal" ? "Chapitre transversal" : `Chapitre ${rawNumber}`,
      title,
      documents,
    });
  });

  if (!chapters.length) throw new Error("Aucun chapitre trouvé dans le sommaire Bertault.");

  for (const chapter of chapters) {
    const course = chapter.documents.find((document) => document.kind === "course");
    if (!course) continue;
    try {
      course.pages = await downloadPageCount(course.url);
    } catch (error) {
      console.warn(`Page count indisponible pour ${chapter.id}:`, error.message);
    }
  }

  await fs.writeFile(
    OUTPUT,
    `${JSON.stringify(
      {
        version: 1,
        generatedAt: new Date().toISOString().slice(0, 10),
        sourceUrl: SOURCE_URL,
        chapters,
      },
      null,
      2,
    )}\n`,
  );

  console.log(`${chapters.length} chapitres importés dans ${path.relative(process.cwd(), OUTPUT)}.`);
}

await main();
