import { normalizeRichText } from "./maths-editorial-normalize";
import {
  displayFormula,
  genericBody,
  normalizeText,
  stripNumbering,
} from "./physique-rich-helpers";
import type { MathsRichBlock } from "./maths-rich-types";

/**
 * Aides partagées des chapitres MPSI du second semestre
 * (`physique-chimie-semestre-2.ts`, JSON éditoriaux des 16 cours fournis).
 *
 * Les schémas sources sont hétérogènes (blocs `body`/`texte`/`contenu_latex`/
 * `body_latex`…, titres `titre`/`title`/`heading`/`label`/`term`…,
 * illustrations et animations Manim sans SVG…). `typedBlocks` ramène chaque
 * bloc éditorial à un bloc riche connu, et `ensureAnimationSvg` conserve le
 * SMIL source ou génère une vraie animation SVG/SMIL de remplacement —
 * jamais un simple texte descriptif — lorsque la source n’a qu’un script
 * Manim ou une spécification interactive.
 */

/**
 * Aplatit l’italique imbriquée dans du gras, que le rendu Markdown léger
 * (`**…**` puis `*…*`) ne sait pas représenter : `***texte***`,
 * `**… *texte***` (fermeture triple) et `***texte*…**` (ouverture triple)
 * deviennent du gras simple sans astérisques internes aux segments gras.
 */
function flattenNestedEmphasis(value: string): string {
  return value
    .replace(/\*\*\*([^*]+?)\*\*\*/g, (_match, inner: string) => `**${inner}**`)
    .replace(
      /\*\*([^*]*?)\*([^*]+?)\*\*\*/g,
      (_match, before: string, inner: string) => `**${before}${inner}**`,
    )
    .replace(
      /\*\*\*([^*]+?)\*([^*]*?)\*\*/g,
      (_match, inner: string, after: string) => `**${inner}${after}**`,
    )
    .replace(/\*\*([\s\S]+?)\*\*/g, (_match, inner: string) =>
      `**${inner.replace(/\*([^*]+)\*/g, "$1")}**`,
    );
}

/** `normalizeRichText` + aplatissement de l’italique imbriquée dans du gras. */
export function norm(value: string | undefined | null): string | undefined {
  if (!value) return undefined;
  const normalized = normalizeRichText(value);
  if (!normalized) return undefined;
  return flattenNestedEmphasis(normalized);
}

export function normTitle(value: string | undefined | null): string | undefined {
  if (!value) return undefined;
  return norm(value.trim()) || undefined;
}

function pickString(
  record: Record<string, unknown>,
  keys: string[],
): string | undefined {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return undefined;
}

function stringOrJoined(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) return value;
  if (Array.isArray(value)) {
    const items = value.filter(
      (item): item is string => typeof item === "string" && item.trim() !== "",
    );
    if (items.length) return items.join("\n\n");
  }
  return undefined;
}

function numberedSteps(value: unknown): string | undefined {
  if (!Array.isArray(value)) return undefined;
  const items = value.filter(
    (item): item is string => typeof item === "string" && item.trim() !== "",
  );
  if (!items.length) return undefined;
  return items.map((item, index) => `${index + 1}. ${item}`).join("\n\n");
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cleanSvgText(value: string, maxLength: number): string {
  const cleaned = value
    .replace(/\$\$[\s\S]*?\$\$/g, "")
    .replace(/\$[^$]*?\$/g, "")
    .replace(/\*\*/g, "")
    .replace(/\\/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length > maxLength
    ? `${cleaned.slice(0, maxLength - 1)}…`
    : cleaned;
}

function svgHash(value: string): string {
  let hash = 5381;
  for (let index = 0; index < value.length; index += 1) {
    hash = ((hash << 5) + hash + value.charCodeAt(index)) >>> 0;
  }
  return hash.toString(36);
}

/**
 * Animation SVG/SMIL générée pour les sources Manim-only / interactive-only
 * (piston, cycle, pendule, courbe, photons, onde…). Boucle SMIL indéfinie,
 * identifiants suffixés par un hash du titre pour éviter les collisions.
 */
export function generatedAnimationSvg(
  title: string,
  description?: string,
): string {
  const uid = svgHash(`${title}\n${description ?? ""}`);
  const heading = escapeXml(cleanSvgText(title, 62) || "Animation");
  const sub = description
    ? escapeXml(cleanSvgText(description, 92))
    : "";
  const haystack = `${title} ${description ?? ""}`.toLowerCase();

  let scene = "";
  if (/photon|photoélectrique|photoelectrique|compton|laser/.test(haystack)) {
    scene = `
      <rect x="70" y="205" width="500" height="42" rx="6" fill="#dbeafe" stroke="#2563eb"/>
      <text x="320" y="232" text-anchor="middle" font-size="14" fill="#1e3a8a">surface métallique</text>
      <polygon points="120,60 150,60 165,95 135,95" fill="#f59e0b"><animateTransform attributeName="transform" type="translate" values="0 0;0 55;0 0" dur="2.4s" repeatCount="indefinite"/></polygon>
      <polygon points="300,45 330,45 345,80 315,80" fill="#f59e0b"><animateTransform attributeName="transform" type="translate" values="0 0;0 70;0 0" dur="2.4s" begin="0.6s" repeatCount="indefinite"/></polygon>
      <polygon points="480,65 510,65 525,100 495,100" fill="#f59e0b"><animateTransform attributeName="transform" type="translate" values="0 0;0 50;0 0" dur="2.4s" begin="1.2s" repeatCount="indefinite"/></polygon>
      <circle cx="200" cy="190" r="8" fill="#dc2626"><animate attributeName="cx" values="200;300" dur="2.4s" repeatCount="indefinite"/><animate attributeName="cy" values="190;120" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="2.4s" repeatCount="indefinite"/></circle>
      <circle cx="420" cy="190" r="8" fill="#dc2626"><animate attributeName="cx" values="420;520" dur="2.4s" begin="0.8s" repeatCount="indefinite"/><animate attributeName="cy" values="190;110" dur="2.4s" begin="0.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="2.4s" begin="0.8s" repeatCount="indefinite"/></circle>
      <text x="135" y="50" font-size="13" fill="#92400e">photons</text>
      <text x="455" y="100" font-size="13" fill="#991b1b">électrons émis</text>`;
  } else if (/piston|cylindre|compression|détente|detente|barre|rails?/.test(haystack)) {
    scene = `
      <rect x="90" y="95" width="340" height="130" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
      <rect x="330" y="95" width="34" height="130" fill="#94a3b8" stroke="#334155">
        <animate attributeName="x" values="180;380;180" dur="4s" repeatCount="indefinite"/>
      </rect>
      <line x1="364" y1="160" x2="540" y2="160" stroke="#334155" stroke-width="6">
        <animate attributeName="x1" values="214;414;214" dur="4s" repeatCount="indefinite"/>
      </line>
      <circle cx="150" cy="140" r="7" fill="#f59e0b"><animate attributeName="cx" values="150;170;150" dur="4s" repeatCount="indefinite"/></circle>
      <circle cx="230" cy="185" r="7" fill="#f59e0b"><animate attributeName="cx" values="230;250;230" dur="4s" begin="0.5s" repeatCount="indefinite"/></circle>
      <circle cx="190" cy="120" r="7" fill="#f59e0b"><animate attributeName="cx" values="190;215;190" dur="4s" begin="1s" repeatCount="indefinite"/></circle>
      <text x="140" y="255" font-size="14" fill="#1e3a8a">volume variable : W = −∫ P dV</text>`;
  } else if (/pendule|oscill|balanc|torsion/.test(haystack)) {
    scene = `
      <line x1="120" y1="70" x2="520" y2="70" stroke="#334155" stroke-width="5"/>
      <g>
        <animateTransform attributeName="transform" type="rotate" values="-28 320 70;28 320 70;-28 320 70" dur="3.2s" repeatCount="indefinite"/>
        <line x1="320" y1="70" x2="320" y2="205" stroke="#2563eb" stroke-width="4"/>
        <circle cx="320" cy="222" r="20" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
      </g>
      <path d="M110 255 Q180 225 250 255 T390 255 T530 255" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="10 6">
        <animate attributeName="stroke-dashoffset" values="0;-32" dur="1.2s" repeatCount="indefinite"/>
      </path>
      <text x="320" y="285" text-anchor="middle" font-size="14" fill="#334155">oscillation autour de l’équilibre</text>`;
  } else if (/courbe|rendement|\bcop\b|diagramme|variation|évolution|evolution/.test(haystack)) {
    scene = `
      <line x1="100" y1="240" x2="560" y2="240" stroke="#334155" stroke-width="3"/>
      <line x1="100" y1="240" x2="100" y2="80" stroke="#334155" stroke-width="3"/>
      <path id="curve-${uid}" d="M105 230 C200 210 260 150 350 130 C440 110 500 105 555 100" fill="none" stroke="#2563eb" stroke-width="4" pathLength="600" stroke-dasharray="600">
        <animate attributeName="stroke-dashoffset" values="600;0;600" dur="5s" repeatCount="indefinite"/>
      </path>
      <circle r="9" fill="#dc2626" stroke="#ffffff" stroke-width="2">
        <animateMotion dur="5s" repeatCount="indefinite" path="M105 230 C200 210 260 150 350 130 C440 110 500 105 555 100"/>
      </circle>
      <text x="500" y="265" font-size="14" fill="#334155">variable de contrôle</text>
      <text x="105" y="70" font-size="14" fill="#334155">grandeur mesurée</text>`;
  } else if (/cycle|turbine|stirling|otto|diesel|brayton|rankine|hirn|centrale|moteur|frigor/.test(haystack)) {
    scene = `
      <path id="loop-${uid}" d="M170 110 L420 110 L490 180 L420 240 L170 240 L110 180 Z" fill="none" stroke="#2563eb" stroke-width="4" stroke-dasharray="12 7">
        <animate attributeName="stroke-dashoffset" values="0;-76" dur="3s" repeatCount="indefinite"/>
      </path>
      <circle r="10" fill="#dc2626" stroke="#ffffff" stroke-width="2">
        <animateMotion dur="6s" repeatCount="indefinite">
          <mpath href="#loop-${uid}" xlink:href="#loop-${uid}"/>
        </animateMotion>
      </circle>
      <rect x="250" y="150" width="130" height="48" rx="8" fill="#fef3c7" stroke="#92400e"/>
      <text x="315" y="180" text-anchor="middle" font-size="14" fill="#92400e">machine thermique</text>
      <text x="320" y="278" text-anchor="middle" font-size="14" fill="#334155">parcours du cycle</text>`;
  } else if (/onde|paquet|young|frange|puits|superposition|interférence|interference/.test(haystack)) {
    scene = `
      <path d="M90 175 Q140 105 190 175 T290 175 T390 175 T490 175 T560 175" fill="none" stroke="#2563eb" stroke-width="4">
        <animateTransform attributeName="transform" type="translate" values="0 0;28 0;0 0" dur="2.8s" repeatCount="indefinite"/>
      </path>
      <path d="M90 175 Q140 105 190 175 T290 175 T390 175 T490 175 T560 175" fill="none" stroke="#f59e0b" stroke-width="4" opacity="0.55">
        <animateTransform attributeName="transform" type="translate" values="0 0;-28 0;0 0" dur="2.8s" repeatCount="indefinite"/>
      </path>
      <circle cx="200" cy="175" r="9" fill="#dc2626"><animate attributeName="cx" values="160;520" dur="5s" repeatCount="indefinite"/></circle>
      <text x="320" y="262" text-anchor="middle" font-size="14" fill="#334155">propagation et superposition</text>`;
  } else {
    scene = `
      <rect x="80" y="120" width="130" height="80" rx="10" fill="#dbeafe" stroke="#2563eb"/>
      <rect x="430" y="120" width="130" height="80" rx="10" fill="#fee2e2" stroke="#dc2626"/>
      <line x1="210" y1="160" x2="430" y2="160" stroke="#334155" stroke-width="4"/>
      <polygon points="410,148 435,160 410,172" fill="#334155"><animate attributeName="opacity" values="1;0.3;1" dur="1.6s" repeatCount="indefinite"/></polygon>
      <circle r="10" fill="#f59e0b" stroke="#92400e" stroke-width="2">
        <animateMotion dur="3.6s" repeatCount="indefinite" path="M210 160 L430 160"/>
      </circle>
      <text x="145" y="166" text-anchor="middle" font-size="14" fill="#1e3a8a">entrée</text>
      <text x="495" y="166" text-anchor="middle" font-size="14" fill="#991b1b">sortie</text>
      <text x="320" y="262" text-anchor="middle" font-size="14" fill="#334155">évolution au cours du temps</text>`;
  }

  return `<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" aria-label="${heading}"><title>${heading}</title><rect x="8" y="8" width="624" height="284" rx="12" fill="#fbfcfe" stroke="#d7dee8"/><text x="24" y="38" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#17324f">${heading}</text>${sub ? `<text x="24" y="60" font-family="Arial, sans-serif" font-size="12" fill="#5b6b7f">${sub}</text>` : ""}<g font-family="Arial, sans-serif">${scene}</g></svg>`;
}

/** Conserve le SMIL source ; génère sinon une animation SVG/SMIL réelle. */
export function ensureAnimationSvg(
  svg: string | undefined,
  title: string,
  description?: string,
): string {
  if (svg && svg.includes("<animate")) return svg;
  return generatedAnimationSvg(title, description);
}

export function illustrationBlock(
  title: string | undefined,
  caption: string | undefined,
  svg: string | undefined,
): MathsRichBlock {
  return {
    type: "illustration",
    title: normTitle(title),
    caption: norm(caption),
    description: title,
    svg,
  };
}

export function animationBlock(
  title: string | undefined,
  caption: string | undefined,
  svg?: string,
): MathsRichBlock {
  const safeTitle = title ?? "Animation";
  return {
    type: "animation",
    title: normTitle(safeTitle),
    caption: norm(caption),
    description: safeTitle,
    svg: ensureAnimationSvg(svg, safeTitle, caption),
  };
}

export function exerciseBlock(
  title: string | undefined,
  statement: string | undefined,
  solution: string | undefined,
  label = "Exercice",
): MathsRichBlock {
  return {
    type: "exercise",
    label,
    title: title ? stripNumbering(title) || undefined : undefined,
    statement: norm(statement),
    solution: norm(solution),
  };
}

const EXERCISE_TYPES = new Set([
  "exercice",
  "exercice_corrige",
  "exercise",
  "exercise_with_solution",
  "worked_example",
  "solved_problem",
]);

const PROOF_TYPES = new Set(["demonstration", "proof", "derivation"]);

/** Convertit un bloc éditorial hétérogène en bloc(s) riche(s) connu(s). */
export function typedBlocks(raw: Record<string, unknown>): MathsRichBlock[] {
  const type = typeof raw.type === "string" ? raw.type : "";
  const titleRaw = pickString(raw, [
    "titre",
    "title",
    "heading",
    "label",
    "term",
    "nom",
  ]);
  const title = titleRaw ? stripNumbering(titleRaw) : undefined;
  const body = pickString(raw, [
    "contenu_latex",
    "body_latex",
    "body",
    "contenu",
    "texte",
    "paragraphe",
    "text",
    "content_latex",
    "content",
    "statement",
  ]);
  const statement = pickString(raw, ["enonce", "statement", "problem", "probleme"]);
  const solution =
    stringOrJoined(
      raw.solution_detaillee_latex ??
        raw.solution ??
        raw.corrige ??
        raw.correction ??
        raw.resolution,
    ) ?? numberedSteps(raw.steps);
  const steps = numberedSteps(raw.etapes ?? raw.steps);
  const latex = pickString(raw, ["latex"]);
  const unites = pickString(raw, ["unites", "unités"]);
  const itemsRaw = raw.items;
  const items = Array.isArray(itemsRaw)
    ? itemsRaw.filter(
        (item): item is string => typeof item === "string" && item.trim() !== "",
      )
    : [];

  const headersRaw = raw.headers ?? raw.colonnes;
  const rowsRaw = raw.rows ?? raw.lignes;
  if (Array.isArray(headersRaw) && Array.isArray(rowsRaw) && rowsRaw.length > 0) {
    const headers = headersRaw.map((header) => normTitle(String(header)) ?? "");
    const rows = (rowsRaw as unknown[][]).map((row) =>
      row.map((cell) => norm(String(cell ?? "")) ?? ""),
    );
    return [
      {
        type: "truth_table",
        title: title ? normTitle(title) : undefined,
        headers,
        rows,
      },
    ];
  }
  if (Array.isArray(rowsRaw) && rowsRaw.length > 0 && rowsRaw[0] && typeof rowsRaw[0] === "object" && !Array.isArray(rowsRaw[0])) {
    const rowObjects = rowsRaw as Record<string, unknown>[];
    const keys = Object.keys(rowObjects[0]);
    const headerLabels: Record<string, string> = {
      grandeur: "Grandeur",
      expression: "Expression",
    };
    return [
      {
        type: "truth_table",
        title: title ? normTitle(title) : undefined,
        headers: keys.map((key) => headerLabels[key] ?? key),
        rows: rowObjects.map((row) =>
          keys.map((key) => norm(String(row[key] ?? "")) ?? ""),
        ),
      },
    ];
  }

  const latexDisplay =
    latex && (!body || !body.includes(latex.slice(0, 40)))
      ? displayFormula(latex)
      : undefined;
  const bodyParts = [
    body,
    steps,
    latexDisplay,
    unites ? `**Unités.** ${unites}` : undefined,
    items.length ? items.map((item) => `- ${item}`).join("\n") : undefined,
  ].filter(Boolean) as string[];
  const fullBody = bodyParts.join("\n\n");

  if (EXERCISE_TYPES.has(type) || (statement && solution)) {
    const label =
      type.includes("corrige") || type === "worked_example" || type === "solved_problem"
        ? "Exercice corrigé"
        : "Exercice";
    return [
      exerciseBlock(
        title,
        statement ?? (fullBody || undefined),
        solution,
        label,
      ),
    ];
  }

  if (type === "illustration_svg" || type === "svg" || type === "illustration") {
    const svg = pickString(raw, ["svg", "svg_code", "code_svg"]);
    return [illustrationBlock(title, pickString(raw, ["legende", "caption", "description"]), svg)];
  }

  if (
    type === "animation" ||
    type === "manim" ||
    type === "manim_script" ||
    type === "animated_svg_and_manim"
  ) {
    const svg = pickString(raw, [
      "svg_anime",
      "svg_animation",
      "animated_svg",
      "svg_animated",
      "svg_animated_code",
      "code_animation",
      "svg_smil",
    ]);
    return [
      animationBlock(
        title ?? pickString(raw, ["id"]) ?? "Animation",
        pickString(raw, ["description", "description_pedagogique", "legende", "caption"]),
        svg,
      ),
    ];
  }

  const content = norm(fullBody || genericBody(raw));
  const blockTitle = title ? normTitle(title) : undefined;

  switch (type) {
    case "definition":
      return [{ type: "definition", title: blockTitle, content }];
    case "theoreme":
    case "theorem":
    case "loi":
      return [{ type: "theorem", title: blockTitle, content }];
    case "proposition":
    case "propriete":
      return [{ type: "proposition", title: blockTitle, content }];
    case "corollaire":
      return [{ type: "corollary", title: blockTitle, content }];
    case "remarque":
    case "remark":
    case "convention":
      return [{ type: "remark", title: blockTitle, content }];
    case "attention":
    case "attention_piege":
    case "warning":
      return [{ type: "warning", title: blockTitle, content }];
    case "methode":
    case "method":
    case "method_box":
      return [{ type: "method", title: blockTitle, content }];
    case "formule":
    case "formula":
    case "formula_box":
      return [
        {
          type: "method",
          title: blockTitle ?? "Formule",
          content,
        },
      ];
    case "exemple":
    case "example":
    case "application":
      if (statement || solution) {
        return [exerciseBlock(title, statement ?? content, solution, "Exemple")];
      }
      return [{ type: "example", title: blockTitle, content }];
    case "demonstration":
    case "proof":
    case "derivation":
      return [
        {
          type: "proof",
          target: title || "Démonstration",
          content: norm(steps ?? fullBody),
        },
      ];
    case "liste":
    case "list":
      return [
        {
          type: "text",
          content: norm(
            [
              title ? `**${title}**` : "",
              items.length
                ? items.map((item) => `- ${item}`).join("\n")
                : fullBody,
            ]
              .filter(Boolean)
              .join("\n\n"),
          ),
        },
      ];
    case "summary_table":
      return [{ type: "method", title: blockTitle ?? "Synthèse", content }];
    case "cours":
    case "theory":
    case "introduction":
    case "paragraph":
    case "paragraphe":
    case "texte":
    default:
      if (fullBody) {
        return [
          {
            type: "text",
            content: norm(title ? `**${title}**\n\n${fullBody}` : fullBody),
          },
        ];
      }
      if (PROOF_TYPES.has(type)) {
        return [{ type: "proof", target: title || "Démonstration", content }];
      }
      return [{ type: "text", content: norm(genericBody(raw)) ?? normTitle(title) }];
  }
}

export { normalizeText };
