/**
 * MEDIL — catalogue partagé des annales de concours.
 *
 * Ce module ne fait aucun accès réseau : il normalise les libellés des
 * sources officielles, en déduit la matière et le titre MEDIL, et construit
 * les clés naturelles utilisées pour dédupliquer les sujets.
 */

export const BUCKET = "papers";

export const SCHOOLS = {
  ccinp: {
    key: "ccinp",
    slug: "ccinp",
    name: "CCINP",
    short: "CC",
    color: "butter",
    provider: "Concours Commun INP (CCINP)",
    pageUrl: "https://www.concours-commun-inp.fr/fr/epreuves/annales/",
    license: "Tous droits réservés",
    licenseUrl: "https://www.concours-commun-inp.fr/fr/mentions-legales.html",
    attribution:
      "Sujet officiel du Concours Commun INP. Reproduction soumise à l’autorisation du CCINP.",
  },
  mines: {
    key: "mines",
    slug: "mines",
    name: "Mines-Ponts",
    short: "MP",
    color: "sky",
    provider: "Concours Commun Mines-Ponts (CCMP)",
    pageUrl: "https://concoursminesponts.fr/annales/",
    license: "CC BY-NC-ND 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr",
    attribution:
      "Sujet propriété du GIP CCMP, publié sous licence Creative Commons Attribution — Pas d’Utilisation Commerciale — Pas de Modification 4.0.",
  },
  centrale: {
    key: "centrale",
    slug: "centrale",
    name: "Centrale",
    short: "C",
    color: "peach",
    provider: "Concours Centrale-Supélec",
    pageUrl: "https://www.concours-centrale-supelec.fr/sujets-rapports",
    license: "Tous droits réservés",
    licenseUrl: "https://www.concours-centrale-supelec.fr/mentions-legales",
    attribution: "Sujet officiel du Concours Centrale-Supélec. Droits réservés.",
  },
  xens: {
    key: "xens",
    slug: "x-ens",
    name: "X/ENS",
    short: "X",
    color: "lime",
    provider: "Concours X/ENS",
    pageUrl: "https://www.polytechnique.edu/admission-cycle-ingenieur/sujets-et-rapports",
    license: "Tous droits réservés",
    licenseUrl: "https://www.polytechnique.edu/mentions-legales",
    attribution: "Sujet officiel du concours X/ENS. Droits réservés.",
  },
  e3a: {
    key: "e3a",
    slug: "e3a",
    name: "e3a",
    short: "e3a",
    color: "mint",
    provider: "Concours e3a-Polytech",
    pageUrl: "https://www.e3a-polytech.fr/annales-et-rapport/",
    license: "Tous droits réservés",
    licenseUrl: "https://www.e3a-polytech.fr/mentions-legales/",
    attribution: "Sujet officiel du concours e3a-Polytech. Droits réservés.",
  },
};

export const SCHOOL_KEYS = ["ccinp", "mines", "centrale", "xens", "e3a"];
export const TRACKS = ["MP", "MPI", "PC", "PSI"];
export const SUBJECTS = ["Maths", "Physique", "Informatique"];

const SCHOOL_ALIASES = new Map([
  ["ccinp", "ccinp"],
  ["ccp", "ccinp"],
  ["concours commun inp", "ccinp"],
  ["mines", "mines"],
  ["mines-ponts", "mines"],
  ["mines ponts", "mines"],
  ["ccmp", "mines"],
  ["centrale", "centrale"],
  ["centrale-supelec", "centrale"],
  ["centrale supélec", "centrale"],
  ["centrale-supélec", "centrale"],
  ["xens", "xens"],
  ["x-ens", "xens"],
  ["x/ens", "xens"],
  ["x ens", "xens"],
  ["x", "xens"],
  ["e3a", "e3a"],
  ["e3a-polytech", "e3a"],
  ["all", "all"],
]);

export function stripAccents(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Texte lisible : espaces normalisés, apostrophes et tirets harmonisés. */
export function cleanText(value) {
  return String(value ?? "")
    .replace(/\u00a0/g, " ")
    .replace(/[’‘‛`´]/g, "’")
    .replace(/[–—−]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Clé de comparaison insensible aux accents, à la casse, aux apostrophes et à
 * la ponctuation. C'est elle qui alimente la déduplication.
 */
export function keyText(value) {
  return stripAccents(cleanText(value))
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function titleKey(value) {
  return keyText(value);
}

/**
 * Clé de rapprochement souple avec les fiches éditoriales existantes.
 *
 * Certaines fiches curated utilisent un titre générique (« Épreuve de
 * physique », « Épreuve de mathématiques A ») alors que la source officielle
 * expose « Épreuve de physique-chimie 1 » ou « Épreuve de mathématiques ».
 * On ignore donc le numéro/la lettre finale et l'alternance physique /
 * physique-chimie pour retrouver la fiche à compléter, sans jamais fusionner
 * deux épreuves numérotées différentes.
 */
export function baseTitleKey(value) {
  return titleKey(value)
    .replace(/(?: (?:[abc]|[123]))+$/g, "")
    .replace(/\bphysique chimie\b/g, "physique")
    .trim();
}

function paperSuffix(value) {
  const match = titleKey(value).match(/(?:^| )([abc]|[123])$/);
  return match ? match[1] : null;
}

function fuzzyCompatible(existingTitle, candidateTitle) {
  const existing = paperSuffix(existingTitle);
  const candidate = paperSuffix(candidateTitle);
  return !existing || !candidate || existing === candidate;
}

export function slugify(value) {
  return keyText(value).replace(/\s+/g, "-");
}

export function canonicalSchool(value) {
  const key = keyText(value);
  return SCHOOL_ALIASES.get(key) ?? key;
}

export function parseSchoolList(value) {
  if (!value) return SCHOOL_KEYS;
  const parsed = String(value)
    .split(",")
    .map((item) => canonicalSchool(item))
    .filter(Boolean);
  if (parsed.includes("all")) return SCHOOL_KEYS;
  const unknown = parsed.filter((item) => !SCHOOL_KEYS.includes(item));
  if (unknown.length) throw new Error(`École inconnue : ${unknown.join(", ")}`);
  return [...new Set(parsed)];
}

export function parseTrackList(value) {
  if (!value) return TRACKS;
  const parsed = String(value)
    .split(",")
    .map((item) => stripAccents(item).trim().toUpperCase())
    .filter(Boolean);
  const unknown = parsed.filter((item) => !TRACKS.includes(item));
  if (unknown.length) throw new Error(`Filière inconnue : ${unknown.join(", ")} (attendu : ${TRACKS.join(", ")})`);
  return [...new Set(parsed)];
}

export function parseSubjectList(value) {
  if (!value) return SUBJECTS;
  const parsed = String(value)
    .split(",")
    .map((item) => {
      const key = keyText(item);
      if (["math", "maths", "mathematiques"].includes(key)) return "Maths";
      if (["physique", "phys", "physique chimie", "chimie", "modelisation"].includes(key)) return "Physique";
      if (["info", "informatique"].includes(key)) return "Informatique";
      return null;
    })
    .filter(Boolean);
  if (!parsed.length) throw new Error(`Matière inconnue : ${value}`);
  return [...new Set(parsed)];
}

/**
 * "2024", "2022-2026", "2014,2019-2021" -> prédicat.
 */
export function parseYearFilter(value) {
  if (!value) return () => true;
  const ranges = String(value)
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const match = part.match(/^(\d{4})(?:\s*-\s*(\d{4}))?$/);
      if (!match) throw new Error(`Année invalide : ${part}`);
      const start = Number(match[1]);
      const end = match[2] ? Number(match[2]) : start;
      if (start > end) throw new Error(`Plage d’années invalide : ${part}`);
      return [start, end];
    });
  return (year) => ranges.some(([start, end]) => year >= start && year <= end);
}

const SKIP_WORDS = [
  "francais",
  "philosophie",
  "langue",
  "langues",
  "anglais",
  "allemand",
  "arabe",
  "espagnol",
  "italien",
  "portugais",
  "russe",
  "chinois",
  "tipe",
];

function isSkippedLabel(key) {
  if (/(sciences? industrielles?|sciences? de l ingenieur)/.test(key) && !/\bphysique\b/.test(key)) {
    return true;
  }
  return SKIP_WORDS.some((word) => new RegExp(`\\b${word}\\b`).test(key));
}

function findPaperSuffix(key) {
  const number = key.match(/\b([12])\b/);
  if (number) return number[1];
  const letter = key.match(/\b([abc])\b/);
  if (letter) return letter[1].toUpperCase();
  return null;
}

/**
 * Transforme un libellé officiel en sujet MEDIL.
 *
 * Exemples :
 *   "Mathématiques 1"              -> Maths / Épreuve de mathématiques 1
 *   "Physique - Chimie"            -> Physique / Épreuve de physique-chimie
 *   "Modélisation ..."             -> Physique / Épreuve de modélisation
 *   "Informatique (avant 2022)"    -> Informatique / Épreuve d’informatique
 */
export function classifyLabel(rawLabel) {
  const label = cleanText(rawLabel);
  const key = keyText(label);
  if (!key || isSkippedLabel(key)) return null;

  let subject = null;
  if (/\binformatique\b|\binfo\b/.test(key)) subject = "Informatique";
  else if (/\bphysique\b|\bchimie\b|\bmodelisation\b/.test(key)) subject = "Physique";
  else if (/\bmath(?:s|ematiques?)?\b/.test(key) || /\bmaths?\b/.test(key)) subject = "Maths";
  if (!subject) return null;

  const suffix = findPaperSuffix(key);
  let base = null;

  if (subject === "Maths") {
    base = "Épreuve de mathématiques";
  } else if (subject === "Informatique") {
    if (/\boption informatique\b/.test(key)) {
      base = "Épreuve d’option informatique";
    } else if (/\binformatique option\b/.test(key)) {
      base = "Épreuve d’informatique option MP";
    } else if (/\boption mp\b/.test(key) || /\binfo option\b/.test(key)) {
      base = "Épreuve d’informatique option MP";
    } else {
      base = "Épreuve d’informatique";
    }
  } else {
    if (/\bphysique\b/.test(key) && /\bsi\b/.test(key)) {
      base = "Épreuve de physique et sciences industrielles";
    } else if (/\bphysique\b/.test(key) && /\bmodelisation\b/.test(key)) {
      base = "Épreuve de physique-modélisation";
    } else if (/\bmodelisation\b/.test(key)) {
      base = "Épreuve de modélisation";
    } else if (/\bchimie\b/.test(key) && !/\bphysique\b/.test(key)) {
      base = "Épreuve de chimie";
    } else if (/\bphysique\b/.test(key) && /\bchimie\b/.test(key)) {
      base = "Épreuve de physique-chimie";
    } else if (/\bulm\b/.test(key)) {
      base = "Épreuve de physique ULM";
    } else if (/\bxsr\b/.test(key)) {
      base = "Épreuve de physique XSR";
    } else if (/\bxcr\b/.test(key)) {
      base = "Épreuve de physique XCR";
    } else if (/\bphysique\b/.test(key) && /\bu\b/.test(key)) {
      base = "Épreuve de physique U";
    } else {
      base = "Épreuve de physique";
    }
  }

  // Les mentions "ULM", "U", "XSR" et "XCR" font déjà partie du titre.
  const suffixAlreadyInTitle = /(?:ULM|\bU\b|XSR|XCR)\s*$/.test(base);
  const title = suffix && !suffixAlreadyInTitle ? `${base} ${suffix}` : base;

  // Aligne les identifiants sur les fiches éditoriales existantes :
  // « mathématiques » -> « maths », « informatique » -> « info ».
  const slugSource = title
    .replace(/^épreuve (?:de |d’)?/i, "")
    .replace(/^mathématiques\b/i, "maths")
    .replace(/^informatique\b/i, "info")
    .replace(/^physique et sciences industrielles$/i, "physique-si");
  const slug = slugify(slugSource);

  return { subject, title, slug };
}

export function makeCandidate({
  school,
  year,
  track,
  label,
  pageUrl,
  fileUrl = null,
  localPath = null,
  sha256 = null,
  size = null,
  archiveUrl = null,
  archiveEntry = null,
  sourceRank = 0,
  sourceLabel = null,
}) {
  const schoolMeta = SCHOOLS[school];
  if (!schoolMeta) throw new Error(`École inconnue : ${school}`);
  if (!TRACKS.includes(track)) throw new Error(`Filière inconnue : ${track}`);

  const paper = classifyLabel(label);
  if (!paper) return null;

  return {
    school,
    schoolMeta,
    year: Number(year),
    track,
    subject: paper.subject,
    title: paper.title,
    paperSlug: paper.slug,
    pageUrl,
    fileUrl,
    localPath,
    sha256,
    size,
    archiveUrl,
    archiveEntry,
    sourceRank,
    sourceLabel,
  };
}

export function naturalKey(candidate) {
  return [
    canonicalSchool(candidate.schoolMeta?.name ?? candidate.school),
    Number(candidate.year),
    candidate.track,
    candidate.subject,
    titleKey(candidate.title),
  ].join("|");
}

export function candidateId(candidate) {
  const school = SCHOOLS[candidate.school] ?? candidate.schoolMeta;
  const trackSuffix = `-${candidate.track.toLowerCase()}`;
  const paperSlug = String(candidate.paperSlug ?? "sujet");
  const suffix = paperSlug.endsWith(trackSuffix) ? "" : trackSuffix;
  return `${school.slug}-${candidate.year}-${paperSlug}${suffix}`;
}

/** Choisit le candidat le plus fiable quand deux sources exposent le même sujet. */
export function preferCandidate(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (a.sourceRank !== b.sourceRank) return a.sourceRank < b.sourceRank ? a : b;
  const aUrl = a.fileUrl ?? a.archiveUrl ?? "";
  const bUrl = b.fileUrl ?? b.archiveUrl ?? "";
  if (aUrl.length !== bUrl.length) return aUrl.length < bUrl.length ? a : b;
  return aUrl <= bUrl ? a : b;
}

export function dedupeCandidates(candidates) {
  const map = new Map();
  const duplicates = [];

  for (const candidate of candidates) {
    if (!candidate) continue;
    const key = naturalKey(candidate);
    if (!map.has(key)) {
      map.set(key, candidate);
      continue;
    }
    const current = map.get(key);
    const winner = preferCandidate(current, candidate);
    const loser = winner === current ? candidate : current;
    duplicates.push({ key, winner, loser });
    map.set(key, winner);
  }

  return { candidates: [...map.values()], duplicates };
}

export function allocateIds(candidates, existingRows = []) {
  const existingByKey = new Map();
  const fuzzyByKey = new Map();

  for (const row of existingRows) {
    const key = naturalKey({
      schoolMeta: { name: row.school },
      year: row.year,
      track: row.track,
      subject: row.subject,
      title: row.title,
    });
    if (!existingByKey.has(key)) existingByKey.set(key, row);

    const fuzzy = [
      canonicalSchool(row.school),
      Number(row.year),
      row.track,
      row.subject,
      baseTitleKey(row.title),
    ].join("|");
    if (!fuzzyByKey.has(fuzzy)) fuzzyByKey.set(fuzzy, []);
    fuzzyByKey.get(fuzzy).push(row);
  }

  const usedIds = new Set(existingRows.map((row) => row.id));
  const usedExisting = new Set();
  const planned = [];
  const matched = [];

  for (const candidate of candidates) {
    const key = naturalKey(candidate);
    let existing = existingByKey.get(key) ?? null;

    if (existing && usedExisting.has(existing.id)) existing = null;

    if (!existing) {
      const fuzzy = [
        canonicalSchool(candidate.schoolMeta?.name ?? candidate.school),
        Number(candidate.year),
        candidate.track,
        candidate.subject,
        baseTitleKey(candidate.title),
      ].join("|");
      const pool = (fuzzyByKey.get(fuzzy) ?? []).filter(
        (row) => !usedExisting.has(row.id) && fuzzyCompatible(row.title, candidate.title),
      );
      // Une fiche générique ne peut absorber qu'une seule épreuve numérotée :
      // la première (1, A, ...) est complétée, les suivantes restent nouvelles.
      existing = pool[0] ?? null;
    }

    let id;

    if (existing) {
      usedExisting.add(existing.id);
      id = existing.id;
      matched.push({ candidate, existing, id });
    } else {
      const base = candidateId(candidate);
      id = base;
      let index = 2;
      while (usedIds.has(id)) {
        id = `${base}-${index}`;
        index += 1;
      }
      usedIds.add(id);
      planned.push({ candidate, existing: null, id });
    }
  }

  return { planned, matched, existingByKey };
}

export function formatCandidate(candidate) {
  return [
    candidate.schoolMeta.name,
    candidate.year,
    candidate.track,
    candidate.subject,
    candidate.title,
  ].join(" · ");
}
