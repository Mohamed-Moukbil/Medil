#!/usr/bin/env node
/**
 * MEDIL — D1 row-size budget check.
 *
 * D1 rejects rows larger than 2 MB. JSON columns (courses.sections,
 * papers.content, …) are also guarded by CHECK constraints at 1.9 MB so the
 * rest of the row cannot push them over the hard limit.
 *
 * Usage:
 *   npm run check:d1-rows
 *   npm run check:d1-rows -- backups/phase0-YYYYMMDD-HHMMSS
 */

import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  courseRow,
  dailyRow,
  exerciseRow,
  paperRow,
  replyRows,
  threadRow,
} from "./seed.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HARD_LIMIT = 2 * 1024 * 1024;
const SAFE_LIMIT = 1_900_000;

function bytes(value) {
  return Buffer.byteLength(JSON.stringify(value), "utf8");
}

function summarize(label, rows, extra = () => null) {
  let maxBytes = 0;
  let maxId = null;
  let overHard = 0;
  let overSafe = 0;
  const largest = [];

  for (const row of rows) {
    const size = bytes(row);
    const id = row.id ?? row.email ?? row.user_id ?? "(no id)";
    if (size > maxBytes) {
      maxBytes = size;
      maxId = id;
    }
    if (size >= HARD_LIMIT) overHard += 1;
    else if (size >= SAFE_LIMIT) overSafe += 1;
    if (size >= SAFE_LIMIT) largest.push({ id, bytes: size, ...extra(row) });
  }

  largest.sort((a, b) => b.bytes - a.bytes);

  return { label, rows: rows.length, maxBytes, maxId, overHard, overSafe, largest: largest.slice(0, 5) };
}

function print(result) {
  const status = result.overHard > 0 ? "✖" : result.overSafe > 0 ? "!" : "✓";
  console.log(
    `${status} ${result.label.padEnd(28)} ${String(result.rows).padStart(5)} rows  ` +
      `max ${result.maxBytes.toLocaleString("fr-FR")} B (${result.maxId})`,
  );
  for (const item of result.largest) {
    console.log(
      `    ${item.bytes.toLocaleString("fr-FR")} B  ${item.id}` +
        (item.sectionsBytes ? `  sections ${item.sectionsBytes.toLocaleString("fr-FR")} B` : ""),
    );
  }
}

async function loadEditorial() {
  const source = await readFile(path.join(ROOT, "data", "medil-editorial.js"), "utf8");
  const start = source.indexOf("{");
  const end = source.lastIndexOf("}");
  if (start === -1 || end <= start) throw new Error("data/medil-editorial.js is not a MEDIL editorial object");
  return JSON.parse(source.slice(start, end + 1));
}

function editorialRows(editorial) {
  const exerciseId = editorial.dailyChallenge?.id;
  return {
    courses: (editorial.courses ?? []).map(courseRow),
    exercises: (editorial.exercises ?? []).map(exerciseRow),
    papers: (editorial.papers ?? []).map(paperRow),
    daily_challenges: editorial.dailyChallenge ? [dailyRow(editorial.dailyChallenge, exerciseId)] : [],
    forum_threads: (editorial.threads ?? []).map(threadRow),
    forum_replies: (editorial.threads ?? []).flatMap(replyRows),
  };
}

async function findExportDirectory(explicit) {
  if (explicit) return path.resolve(ROOT, explicit);
  const backups = path.join(ROOT, "backups");
  let entries;
  try {
    entries = await readdir(backups, { withFileTypes: true });
  } catch {
    return null;
  }
  const candidates = entries
    .filter((entry) => entry.isDirectory() && entry.name.startsWith("phase0-"))
    .map((entry) => entry.name)
    .sort();
  return candidates.length ? path.join(backups, candidates.at(-1)) : null;
}

async function exportRows(directory) {
  const tableDir = path.join(directory, "tables");
  let files;
  try {
    files = await readdir(tableDir);
  } catch {
    return null;
  }

  const rows = {};
  for (const file of files.filter((name) => name.endsWith(".ndjson")).sort()) {
    const text = await readFile(path.join(tableDir, file), "utf8");
    rows[file.replace(/\.ndjson$/, "")] = text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => JSON.parse(line));
  }
  return rows;
}

function sectionsBudget(row) {
  if (typeof row.sections !== "string") return null;
  return Buffer.byteLength(row.sections, "utf8");
}

async function main() {
  const editorial = editorialRows(await loadEditorial());
  const results = Object.entries(editorial).map(([label, rows]) =>
    summarize(`editorial:${label}`, rows, (row) => ({
      sectionsBytes: sectionsBudget(row),
    })),
  );

  const exportDir = await findExportDirectory(process.argv[2]);
  if (exportDir) {
    const rowsByTable = await exportRows(exportDir);
    if (rowsByTable) {
      console.log(`\nSupabase export: ${path.relative(ROOT, exportDir)}\n`);
      for (const [label, rows] of Object.entries(rowsByTable)) {
        results.push(
          summarize(`export:${label}`, rows, (row) => ({
            sectionsBytes: sectionsBudget(row),
          })),
        );
      }
    }
  }

  console.log("D1 row-size budget (hard 2 MB, JSON safety 1.9 MB)\n");
  for (const result of results) print(result);

  const failures = results.filter((result) => result.overHard > 0);
  const warnings = results.filter((result) => result.overSafe > 0);
  console.log(
    `\n${failures.length} table(s) over the hard limit, ` +
      `${warnings.length} over the JSON safety budget.`,
  );
  if (failures.length > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(`\n✖ ${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
});
