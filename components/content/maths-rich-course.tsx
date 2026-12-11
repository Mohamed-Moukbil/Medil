import { Icon, type IconName } from "@/components/icons";
import { renderCourseFormula, renderCourseInline, renderCourseText } from "@/lib/content/course-rich-text";
import type {
  MathsRichBlock,
  MathsRichChapterContent,
  MathsRichItem,
} from "@/lib/content/maths-rich-types";

type BlockTone =
  | "definition"
  | "proposition"
  | "theorem"
  | "proof"
  | "warning"
  | "tip"
  | "remark"
  | "method"
  | "example"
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
              dangerouslySetInnerHTML={{ __html: renderCourseText(item.name) }}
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
              dangerouslySetInnerHTML={{ __html: renderCourseText(item.reading) }}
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
  number?: number;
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
              `${label}${typeof number === "number" ? ` ${number}` : ""}`,
            ),
          }}
        />
        {title ? (
          <h4 dangerouslySetInnerHTML={{ __html: renderCourseText(title) }} />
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
        <h5 dangerouslySetInnerHTML={{ __html: renderCourseText(example.title) }} />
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
                dangerouslySetInnerHTML={{ __html: renderCourseText(header) }}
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
                  dangerouslySetInnerHTML={{ __html: renderCourseText(cell) }}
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
      ) : null}
      {block.caption ? (
        <figcaption dangerouslySetInnerHTML={{ __html: renderCourseText(block.caption) }} />
      ) : null}
    </figure>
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
          <BlockHeader label="Table de vérité" icon="grid" title={block.title} />
          <TruthTable block={block} />
        </article>
      );

    case "illustration":
      return (
        <article className="rich-block rich-block--illustration">
          <BlockHeader label="Illustration" icon="eye" />
          <Illustration block={block} />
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
 * Les parties reprennent la colonne latérale collante des chapitres Medil ;
 * les sous-parties et leurs blocs typés se déroulent dans la colonne
 * principale.
 */
export function MathsRichCourse({ content }: { content: MathsRichChapterContent }) {
  return (
    <div className="maths-rich-course">
      <div
        className="maths-course-intro rich-course-intro"
        dangerouslySetInnerHTML={{ __html: renderCourseText(content.introduction) }}
      />

      {content.sections.map((section) => (
        <section
          className="maths-section-block rich-course-section"
          id={`section-${section.id.toLowerCase()}`}
          key={section.id}
        >
          <header className="maths-section-side">
            <span className="maths-section-kicker">Partie {section.id}</span>
            <h2 dangerouslySetInnerHTML={{ __html: renderCourseText(section.title) }} />
          </header>

          <div className="maths-section-main rich-course-main">
            {section.subsections.map((subsection) => (
              <div
                className="rich-subsection"
                id={`section-${subsection.id.replace(/\./g, "-").toLowerCase()}`}
                key={subsection.id}
              >
                <header className="rich-subsection-head">
                  <span className="rich-subsection-id">{subsection.id}</span>
                  <h3 dangerouslySetInnerHTML={{ __html: renderCourseText(subsection.title) }} />
                </header>

                {subsection.blocks.map((block, index) => (
                  <RichBlockView block={block} key={`${subsection.id}-${index}`} />
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
