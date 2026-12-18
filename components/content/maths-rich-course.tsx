import { Icon, type IconName } from "@/components/icons";
import { renderCourseFormula, renderCourseInline, renderCourseText } from "@/lib/content/course-rich-text";
import type {
  MathsRichBlock,
  MathsRichChapterContent,
  MathsRichItem,
  MathsRichSection,
} from "@/lib/content/maths-rich-types";

type BlockTone =
  | "definition"
  | "proposition"
  | "theorem"
  | "corollary"
  | "proof"
  | "warning"
  | "tip"
  | "remark"
  | "method"
  | "example"
  | "exercise"
  | "counterexample"
  | "text";

function RichText({
  value,
  className = "rich-prose",
}: {
  value: string | null | undefined;
  className?: string;
}) {
  if (!value) return null;
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: renderCourseText(value) }}
    />
  );
}

function RichItem({ item }: { item: string | MathsRichItem }) {
  if (typeof item === "string") {
    return <li className="rich-item" dangerouslySetInnerHTML={{ __html: renderCourseText(item) }} />;
  }

  return (
    <li className="rich-item">
      {item.name || item.latex || item.reading ? (
        <div className="rich-item-head">
          {item.name ? (
            <span
              className="rich-item-name"
              dangerouslySetInnerHTML={{ __html: renderCourseInline(item.name) }}
            />
          ) : null}
          {item.latex ? (
            <span
              className="rich-item-formula"
              dangerouslySetInnerHTML={{ __html: renderCourseFormula(item.latex) }}
            />
          ) : null}
          {item.reading ? (
            <span
              className="rich-item-reading"
              dangerouslySetInnerHTML={{ __html: renderCourseInline(item.reading) }}
            />
          ) : null}
        </div>
      ) : null}
      {item.description ? (
        <RichText value={item.description} className="rich-prose rich-item-description" />
      ) : null}
      {item.content ? (
        <RichText value={item.content} className="rich-prose rich-item-content" />
      ) : null}
    </li>
  );
}

function RichItems({
  items,
  ordered = false,
}: {
  items?: (string | MathsRichItem)[];
  ordered?: boolean;
}) {
  if (!items || items.length === 0) return null;

  if (ordered) {
    return (
      <ol className="rich-items rich-items--ordered">
        {items.map((item, index) => (
          <RichItem item={item} key={index} />
        ))}
      </ol>
    );
  }

  return (
    <ul className="rich-items">
      {items.map((item, index) => (
        <RichItem item={item} key={index} />
      ))}
    </ul>
  );
}

function BlockHeader({
  label,
  number,
  title,
  icon,
}: {
  label: string;
  number?: number | string;
  title?: string;
  icon: IconName;
}) {
  return (
    <header className="rich-block-head">
      <span className="rich-block-icon" aria-hidden="true">
        <Icon name={icon} />
      </span>
      <div className="rich-block-heading">
        <p
          className="rich-block-label"
          dangerouslySetInnerHTML={{
            __html: renderCourseInline(
              `${label}${number !== undefined && number !== "" ? ` ${number}` : ""}`,
            ),
          }}
        />
        {title ? (
          <h4 dangerouslySetInnerHTML={{ __html: renderCourseInline(title) }} />
        ) : null}
      </div>
    </header>
  );
}

function BlockCard({
  block,
  tone,
  label,
  icon,
  children,
}: {
  block: MathsRichBlock;
  tone: BlockTone;
  label: string;
  icon: IconName;
  children: React.ReactNode;
}) {
  return (
    <article className={`rich-block rich-block--${tone}`}>
      <BlockHeader label={label} number={block.number} title={block.title} icon={icon} />
      <div className="rich-block-body">{children}</div>
    </article>
  );
}

function MethodExample({ block }: { block: MathsRichBlock }) {
  const example = block.example;
  if (!example) return null;

  return (
    <div className="rich-example rich-example--nested">
      <p className="rich-example-label">Exemple</p>
      {example.title ? (
        <h5 dangerouslySetInnerHTML={{ __html: renderCourseInline(example.title) }} />
      ) : null}
      <RichText value={example.statement} />
      {example.solution ? (
        <>
          <p className="rich-example-part">Solution</p>
          <RichText value={example.solution} />
        </>
      ) : null}
      {example.negation ? (
        <>
          <p className="rich-example-part">Négation</p>
          <RichText value={example.negation} />
        </>
      ) : null}
    </div>
  );
}

function TruthTable({ block }: { block: MathsRichBlock }) {
  if (!block.headers || !block.rows) return null;

  return (
    <div className="rich-table-wrap">
      <table className="rich-table">
        <thead>
          <tr>
            {block.headers.map((header, index) => (
              <th
                scope="col"
                key={index}
                dangerouslySetInnerHTML={{ __html: renderCourseInline(header) }}
              />
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  dangerouslySetInnerHTML={{ __html: renderCourseInline(cell) }}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Illustration({ block }: { block: MathsRichBlock }) {
  return (
    <figure className="rich-figure">
      {block.svg ? (
        <div
          className="rich-figure-canvas"
          role="img"
          aria-label={block.description ?? block.caption ?? ""}
          dangerouslySetInnerHTML={{ __html: block.svg }}
        />
      ) : block.gif ? (
        <div className="rich-figure-canvas">
          {/* GIF scientifiques servis depuis public/ : pas de base64 dans le bundle. */}
          {/* eslint-disable-next-line @next/next/no-img-element -- GIF animé servi tel quel */}
          <img
            className="rich-figure-gif"
            src={block.gif}
            alt={block.description ?? block.caption ?? block.title ?? ""}
            width={block.width}
            height={block.height}
            loading="lazy"
          />
        </div>
      ) : null}
      <RichItems items={block.items} />
      {block.caption ? (
        <figcaption>
          <span dangerouslySetInnerHTML={{ __html: renderCourseInline(block.caption) }} />
          {block.page ? <span className="rich-figure-page">{block.page}</span> : null}
        </figcaption>
      ) : block.page ? (
        <figcaption>
          <span className="rich-figure-page">{block.page}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}

const PYTHON_KEYWORDS = new Set([
  "and", "as", "assert", "async", "await", "break", "class", "continue", "def",
  "del", "elif", "else", "except", "finally", "for", "from", "global", "if",
  "import", "in", "is", "lambda", "nonlocal", "not", "or", "pass", "raise",
  "return", "try", "while", "with", "yield", "True", "False", "None",
]);

const PYTHON_BUILTINS = new Set([
  "print", "len", "range", "str", "int", "float", "bool", "list", "dict",
  "set", "tuple", "type", "isinstance", "enumerate", "zip", "sorted",
  "reversed", "sum", "min", "max", "abs", "round", "input", "open", "repr",
  "id", "hash", "any", "all", "map", "filter", "super", "object", "Exception",
  "ValueError", "TypeError", "IndexError", "KeyError", "RuntimeError",
]);

/** Classifie un jeton issu de `tokenizeCode` (groupes de capture du motif). */
type TokenClassifier = (
  match: RegExpExecArray,
  code: string,
) => string | undefined;

/** Coloration syntaxique minimale par motif de jetons : chaque jeton classé
 *  devient un `<span class="tok-…">`, le reste reste du texte React échappé —
 *  aucun HTML injecté (mêmes classes `tok-*` pour tous les langages). */
function tokenizeCode(
  code: string,
  pattern: RegExp,
  classify: TokenClassifier,
): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(code)) !== null) {
    if (match.index > lastIndex) nodes.push(code.slice(lastIndex, match.index));
    const className = classify(match, code);
    nodes.push(
      className ? (
        <span key={key++} className={className}>
          {match[0]}
        </span>
      ) : (
        match[0]
      ),
    );
    lastIndex = pattern.lastIndex;
    if (match[0] === "") pattern.lastIndex += 1;
  }
  if (lastIndex < code.length) nodes.push(code.slice(lastIndex));
  return nodes;
}

function highlightPython(code: string): React.ReactNode[] {
  return tokenizeCode(
    code,
    /(#[^\n]*)|((?:[furbFURB]{0,2})(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(@[A-Za-z_][\w.]*)|\b(\d[\w.]*)\b|([A-Za-z_]\w*)/g,
    (match, source) => {
      const [, comment, stringToken, decorator, number, ident] = match;
      if (comment) return "tok-comment";
      if (stringToken) return "tok-string";
      if (decorator) return "tok-decorator";
      if (number) return "tok-number";
      if (ident) {
        if (PYTHON_KEYWORDS.has(ident)) return "tok-keyword";
        if (ident === "self" || ident === "cls") return "tok-self";
        if (PYTHON_BUILTINS.has(ident)) return "tok-builtin";
        if (/^\s*\(/.test(source.slice(match.index + match[0].length)))
          return "tok-function";
      }
      return undefined;
    },
  );
}

const C_KEYWORDS = new Set([
  "auto", "break", "case", "const", "continue", "default", "do", "else", "enum",
  "extern", "for", "goto", "if", "inline", "register", "restrict", "return",
  "sizeof", "static", "struct", "switch", "typedef", "union", "volatile",
  "while", "_Atomic", "_Generic", "_Static_assert",
]);

/** Types de base et libc, colorés comme les builtins Python (teal). */
const C_TYPES = new Set([
  "char", "short", "int", "long", "float", "double", "void", "signed",
  "unsigned", "_Bool", "bool", "size_t", "ssize_t", "ptrdiff_t", "int8_t",
  "int16_t", "int32_t", "int64_t", "uint8_t", "uint16_t", "uint32_t",
  "uint64_t", "intptr_t", "uintptr_t",
]);

const C_BUILTINS = new Set([
  "printf", "fprintf", "sprintf", "snprintf", "scanf", "fscanf", "sscanf",
  "puts", "putchar", "getchar", "fgets", "fputs", "fgetc", "fputc", "fopen",
  "fclose", "fread", "fwrite", "fseek", "ftell", "rewind", "fflush", "feof",
  "ferror", "perror", "malloc", "calloc", "realloc", "free", "memcpy",
  "memmove", "memset", "memcmp", "strlen", "strcpy", "strncpy", "strcat",
  "strncat", "strcmp", "strncmp", "strchr", "strstr", "abs", "labs", "atoi",
  "atol", "atof", "exit", "abort", "assert", "qsort", "rand", "srand",
  "isspace", "isdigit", "islower", "isupper", "tolower", "toupper", "sin",
  "cos", "tan", "sqrt", "pow", "log", "log2", "exp", "floor", "ceil", "fabs",
  "open", "read", "write", "close", "lseek", "NULL", "EOF", "true", "false",
]);

function highlightC(code: string): React.ReactNode[] {
  return tokenizeCode(
    code,
    /(^[ \t]*#[^\n]*)|(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])')|\b(\d[\w.]*)\b|([A-Za-z_]\w*)/gm,
    (match, source) => {
      const [, preprocessor, comment, stringToken, number, ident] = match;
      if (preprocessor) return "tok-decorator";
      if (comment) return "tok-comment";
      if (stringToken) return "tok-string";
      if (number) return "tok-number";
      if (ident) {
        if (C_KEYWORDS.has(ident)) return "tok-keyword";
        if (C_TYPES.has(ident) || C_BUILTINS.has(ident)) return "tok-builtin";
        if (/^\s*\(/.test(source.slice(match.index + match[0].length)))
          return "tok-function";
      }
      return undefined;
    },
  );
}

const OCAML_KEYWORDS = new Set([
  "and", "as", "assert", "begin", "class", "constraint", "do", "done",
  "downto", "else", "end", "exception", "external", "false", "for", "fun",
  "function", "functor", "if", "in", "include", "inherit", "initializer",
  "lazy", "let", "match", "method", "module", "mutable", "new", "nonrec",
  "object", "of", "open", "or", "private", "raise", "rec", "sig", "struct",
  "then", "to", "true", "try", "type", "val", "virtual", "when", "while",
  "with",
]);

/** Coloration OCaml par balayage : les commentaires `(* … *)` sont imbriqués
 *  en OCaml, un motif régulier ne peut donc pas les découper. */
function highlightOCaml(code: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let key = 0;
  let plain = "";
  const push = (text: string, className?: string) => {
    if (!text) return;
    if (className) {
      if (plain) {
        nodes.push(plain);
        plain = "";
      }
      nodes.push(
        <span key={key++} className={className}>
          {text}
        </span>,
      );
    } else {
      plain += text;
    }
  };

  let index = 0;
  while (index < code.length) {
    const char = code[index];
    if (char === "(" && code[index + 1] === "*") {
      let depth = 1;
      let end = index + 2;
      while (end < code.length && depth > 0) {
        if (code[end] === "(" && code[end + 1] === "*") {
          depth += 1;
          end += 2;
        } else if (code[end] === "*" && code[end + 1] === ")") {
          depth -= 1;
          end += 2;
        } else {
          end += 1;
        }
      }
      push(code.slice(index, end), "tok-comment");
      index = end;
      continue;
    }
    if (char === '"') {
      let end = index + 1;
      while (end < code.length && code[end] !== '"') {
        if (code[end] === "\\") end += 1;
        end += 1;
      }
      end = Math.min(end + 1, code.length);
      push(code.slice(index, end), "tok-string");
      index = end;
      continue;
    }
    if (char === "'") {
      const literal = /^'(?:\\.|[^'\\\n])'/.exec(code.slice(index));
      if (literal) {
        push(literal[0], "tok-string");
        index += literal[0].length;
        continue;
      }
      push(char);
      index += 1;
      continue;
    }
    if (char >= "0" && char <= "9") {
      const number = /^\d[\w.]*/.exec(code.slice(index));
      if (number) {
        push(number[0], "tok-number");
        index += number[0].length;
        continue;
      }
    }
    if (/[A-Za-z_]/.test(char)) {
      let end = index + 1;
      while (end < code.length && /[A-Za-z0-9_']/.test(code[end])) end += 1;
      while (code[end] === "." && /[A-Za-z_]/.test(code[end + 1] ?? "")) {
        end += 1;
        while (end < code.length && /[A-Za-z0-9_']/.test(code[end])) end += 1;
      }
      const word = code.slice(index, end);
      let className: string | undefined;
      if (!word.includes(".") && OCAML_KEYWORDS.has(word)) {
        className = "tok-keyword";
      } else if (/^[A-Z]/.test(word)) {
        className = "tok-builtin";
      } else if (/(?:^|\n)[ \t]*(?:let\s+(?:rec\s+)?|and\s+)$/.test(code.slice(0, index))) {
        className = "tok-function";
      } else if (/^\s*\(/.test(code.slice(end))) {
        className = "tok-function";
      }
      push(word, className);
      index = end;
      continue;
    }
    push(char);
    index += 1;
  }
  if (plain) nodes.push(plain);
  return nodes;
}

const SHELL_KEYWORDS = new Set([
  "case", "do", "done", "elif", "else", "esac", "fi", "for", "function",
  "if", "in", "local", "readonly", "declare", "return", "then", "until",
  "while",
]);

const SHELL_BUILTINS = new Set([
  "echo", "printf", "read", "cd", "pwd", "test", "set", "unset", "shift",
  "export", "true", "false", "gcc", "cc", "ocamlc", "ocamlopt", "make",
]);

/** Coloration minimale bash/Makefile : commentaires, chaînes, variables
 *  (`$VAR`, `$(VAR)`) en décorateur, commande en tête de ligne en fonction. */
function highlightShell(code: string): React.ReactNode[] {
  return tokenizeCode(
    code,
    /(#[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:[^'\\\n])*')|(\$\([^)\n]*\)|\$\{[^}\n]*\}|\$[A-Za-z_]\w*|\$\$|\$\?|\$\d+)|\b(\d[\w.]*)\b|([A-Za-z_][\w-]*)/g,
    (match, source) => {
      const [, comment, stringToken, variable, number, ident] = match;
      if (comment) return "tok-comment";
      if (stringToken) return "tok-string";
      if (variable) return "tok-decorator";
      if (number) return "tok-number";
      if (ident) {
        if (SHELL_KEYWORDS.has(ident)) return "tok-keyword";
        if (SHELL_BUILTINS.has(ident)) return "tok-builtin";
        if (/(?:^|\n)[ \t]*$/.test(source.slice(0, match.index)))
          return "tok-function";
      }
      return undefined;
    },
  );
}

function RichBlockView({ block }: { block: MathsRichBlock }) {
  switch (block.type) {
    case "definition":
      return (
        <BlockCard block={block} tone="definition" label="Définition" icon="book">
          <RichText value={block.intro} />
          <RichText value={block.content} />
          <RichItems items={block.items} />
        </BlockCard>
      );

    case "proposition":
      return (
        <BlockCard block={block} tone="proposition" label="Proposition" icon="checkCircle">
          <RichText value={block.intro} />
          <RichText value={block.content} />
          <RichItems items={block.items} />
        </BlockCard>
      );

    case "theorem":
      return (
        <BlockCard block={block} tone="theorem" label="Théorème" icon="target">
          <RichText value={block.intro} />
          <RichText value={block.content} />
          <RichItems items={block.items} />
        </BlockCard>
      );

    case "corollary":
      return (
        <BlockCard block={block} tone="corollary" label="Corollaire" icon="checkCircle">
          <RichText value={block.intro} />
          <RichText value={block.content} />
          <RichItems items={block.items} />
        </BlockCard>
      );

    case "proof":
      return (
        <BlockCard
          block={block}
          tone="proof"
          label={block.target ? `Démonstration · ${block.target}` : "Démonstration"}
          icon="check"
        >
          <RichText value={block.content} />
        </BlockCard>
      );

    case "warning":
      return (
        <BlockCard block={block} tone="warning" label="Point de vigilance" icon="flame">
          <RichText value={block.content} />
          <RichItems items={block.items} />
        </BlockCard>
      );

    case "writing_tip":
      return (
        <BlockCard block={block} tone="tip" label="Conseil de rédaction" icon="lightbulb">
          <RichText value={block.content} />
          <RichItems items={block.items} />
        </BlockCard>
      );

    case "remark":
      return (
        <BlockCard block={block} tone="remark" label="Remarque" icon="quote">
          <RichText value={block.content} />
          <RichItems items={block.items} />
        </BlockCard>
      );

    case "method":
      return (
        <BlockCard block={block} tone="method" label="Méthode" icon="target">
          <RichText value={block.intro} />
          <RichText value={block.content} />
          <RichItems items={block.steps} ordered />
          <MethodExample block={block} />
        </BlockCard>
      );

    case "example":
      return (
        <BlockCard block={block} tone="example" label="Exemple" icon="book">
          <RichText value={block.intro} />
          {block.content ? (
            <RichText value={block.content} />
          ) : (
            <>
              <p className="rich-example-part">Énoncé</p>
              <RichText value={block.statement} />
              {block.solution ? (
                <>
                  <p className="rich-example-part">Solution</p>
                  <RichText value={block.solution} />
                </>
              ) : null}
              {block.negation ? (
                <>
                  <p className="rich-example-part">Négation</p>
                  <RichText value={block.negation} />
                </>
              ) : null}
            </>
          )}
        </BlockCard>
      );

    case "exercise":
      return (
        <BlockCard
          block={block}
          tone="exercise"
          label={block.label ?? "Exercice"}
          icon="book"
        >
          <p className="rich-example-part">Énoncé</p>
          <RichText value={block.statement} />
          {block.analysis ? (
            <>
              <p className="rich-example-part">Analyse méthodologique</p>
              <RichText value={block.analysis} />
            </>
          ) : null}
          {block.solution ? (
            <>
              <p className="rich-example-part">Correction</p>
              <RichText value={block.solution} />
            </>
          ) : null}
        </BlockCard>
      );

    case "examples":
      return (
        <BlockCard block={block} tone="example" label="Exemples" icon="book">
          <RichItems items={block.items} />
        </BlockCard>
      );

    case "counterexample":
      return (
        <BlockCard block={block} tone="counterexample" label="Contre-exemple" icon="flame">
          <RichText value={block.content} />
          <RichItems items={block.items} />
        </BlockCard>
      );

    case "truth_table":
      return (
        <article className="rich-block rich-block--table">
          <BlockHeader label={block.label ?? "Table de vérité"} icon="grid" title={block.title} />
          <TruthTable block={block} />
        </article>
      );

    case "illustration":
      return (
        <article className="rich-block rich-block--illustration">
          <BlockHeader label="Illustration" icon="eye" title={block.title} />
          <Illustration block={block} />
        </article>
      );

    case "animation":
      return (
        <article className="rich-block rich-block--illustration">
          <BlockHeader label="Animation" icon="eye" title={block.title} />
          <Illustration block={block} />
        </article>
      );

    case "code":
      return (
        <article className="rich-block rich-block--code">
          <BlockHeader
            label={block.language ? `Code ${block.language}` : "Code"}
            icon="code"
            title={block.title}
          />
          <pre className="rich-code">
            <code>
              {block.language === "python"
                ? highlightPython(block.code ?? "")
                : block.language === "c"
                  ? highlightC(block.code ?? "")
                  : block.language === "ocaml"
                    ? highlightOCaml(block.code ?? "")
                    : block.language === "bash" || block.language === "makefile"
                      ? highlightShell(block.code ?? "")
                      : block.code}
            </code>
          </pre>
        </article>
      );

    case "text":
    default:
      return (
        <div className="rich-text-block">
          <RichText value={block.content} />
        </div>
      );
  }
}

/**
 * Rendu d’un chapitre de cours au format riche.
 *
 * Une table des matières collante occupe la colonne latérale : elle liste les
 * parties et leurs sous-parties. Sur mobile, elle se replie dans un sommaire
 * dépliable placé avant le contenu.
 */
export function MathsRichCourse({ content }: { content: MathsRichChapterContent }) {
  return (
    <div className="maths-rich-course">
      <div
        className="maths-course-intro rich-course-intro"
        dangerouslySetInnerHTML={{ __html: renderCourseText(content.introduction) }}
      />

      <details className="rich-toc-mobile">
        <summary>
          <span className="rich-toc-summary-icon" aria-hidden="true">
            <Icon name="layers" />
          </span>
          Table des matières
          <span className="rich-toc-summary-meta">{content.sections.length} parties</span>
        </summary>
        <nav aria-label="Table des matières">
          <RichTocList sections={content.sections} />
        </nav>
      </details>

      <div className="maths-rich-layout">
        <aside className="maths-rich-aside">
          <nav className="rich-toc" aria-label="Table des matières">
            <p className="rich-toc-kicker">
              <Icon name="layers" /> Table des matières
            </p>
            <RichTocList sections={content.sections} />
          </nav>
        </aside>

        <div className="maths-rich-content">
          {content.sections.map((section) => (
            <section
              className="rich-course-section"
              id={`part-${section.id.toLowerCase()}`}
              key={section.id}
            >
              <header className="rich-course-section-head">
                <span className="maths-section-kicker">Partie {section.id}</span>
                <h2 dangerouslySetInnerHTML={{ __html: renderCourseInline(section.title) }} />
              </header>

              {section.intro ? (
                <div
                  className="rich-course-section-intro"
                  dangerouslySetInnerHTML={{ __html: renderCourseText(section.intro) }}
                />
              ) : null}

              {section.subsections.map((subsection) => (
                <div
                  className="rich-subsection"
                  id={`section-${subsection.id.replace(/\./g, "-").toLowerCase()}`}
                  key={subsection.id}
                >
                  <header className="rich-subsection-head">
                    <span className="rich-subsection-id">{subsection.id}</span>
                    <h3 dangerouslySetInnerHTML={{ __html: renderCourseInline(subsection.title) }} />
                  </header>

                  {subsection.blocks.map((block, index) => (
                    <RichBlockView block={block} key={`${subsection.id}-${index}`} />
                  ))}
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function RichTocList({ sections }: { sections: MathsRichSection[] }) {
  return (
    <ol className="rich-toc-list">
      {sections.map((section) => (
        <li className="rich-toc-part" key={section.id}>
          <a className="rich-toc-part-link" href={`#part-${section.id.toLowerCase()}`}>
            <span className="rich-toc-part-id">{section.id}</span>
            <span dangerouslySetInnerHTML={{ __html: renderCourseInline(section.title) }} />
          </a>

          <ol className="rich-toc-subsections">
            {section.subsections.map((subsection) => (
              <li key={subsection.id}>
                <a href={`#section-${subsection.id.replace(/\./g, "-").toLowerCase()}`}>
                  <span className="rich-toc-sub-id">{subsection.id}</span>
                  <span
                    dangerouslySetInnerHTML={{ __html: renderCourseInline(subsection.title) }}
                  />
                </a>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
