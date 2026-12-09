import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Tex } from "@/components/tex";
import { MathsFigure } from "@/components/content/maths-figures";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  MATHS_COMMUN_CHAPTERS,
  MATHS_COMMUN_COURSE,
  getMathsChapter,
  getMathsChapterNeighbours,
  mathsChapterPath,
} from "@/lib/content/maths-commun-mpsi-mp2i";
import { renderRichText } from "@/lib/content/rich-text";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";

type ChapterPageProps = {
  params: Promise<{ chapter: string }>;
};

export function generateStaticParams() {
  return MATHS_COMMUN_CHAPTERS.map((chapter) => ({ chapter: chapter.id }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapter: chapterId } = await params;
  const chapter = getMathsChapter(chapterId);
  if (!chapter) return {};

  return buildMetadata({
    title: `${chapter.title} — Maths MPSI / MP2I`,
    description: toPlainText(
      chapter.subtitle ?? chapter.objectives[0] ?? MATHS_COMMUN_COURSE.description,
    ),
    path: mathsChapterPath(chapter),
    type: "article",
  });
}

export default async function MathsChapterPage({ params }: ChapterPageProps) {
  const { chapter: chapterId } = await params;
  const chapter = getMathsChapter(chapterId);
  if (!chapter) notFound();

  const { previous, next } = getMathsChapterNeighbours(chapter.id);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Maths MPSI / MP2I", path: MATHS_COMMUN_COURSE.path },
            { name: chapter.title, path: mathsChapterPath(chapter) },
          ]),
          learningResourceJsonLd({
            name: chapter.title,
            description: toPlainText(
              chapter.subtitle ?? chapter.objectives[0] ?? MATHS_COMMUN_COURSE.description,
              300,
            ),
            path: mathsChapterPath(chapter),
            resourceType: "Cours",
            subject: "Mathématiques",
            level: "MPSI, MP2I",
            datePublished: "2026-12-08",
          }),
        ]}
      />
      <ReadingProgress />

      <section className="reader-hero maths-hero">
        <div className="reader-hero-glow" aria-hidden="true" />
        <div className="container">
          <Link className="back-link" href={MATHS_COMMUN_COURSE.path}>
            <Icon name="arrowLeft" /> Tous les chapitres
          </Link>
          <div className="reader-hero-grid">
            <div className="reader-hero-copy">
              <div className="reader-badges">
                <span className="reader-badge reader-badge--lime">Maths</span>
                <span className="reader-badge">MPSI · MP2I</span>
                <span className="reader-badge">Chapitre {String(chapter.number).padStart(2, "0")}</span>
              </div>
              <h1>{chapter.title}</h1>
              {chapter.subtitle ? <p>{chapter.subtitle}</p> : null}
              <div className="reader-meta">
                <span>
                  <Icon name="book" /> {chapter.tag}
                </span>
                <span>
                  <Icon name="layers" /> {chapter.sections.length} sections
                </span>
                <span>
                  <Icon name="target" /> Semestre {chapter.semester}
                </span>
              </div>
            </div>

            <div className="reader-cover cover--lime">
              <span className="reader-cover-label">MEDIL COURS · ÉDITION 2026</span>
              <div className="reader-cover-equation">
                <span className="maths-chapter-cover-number">
                  {String(chapter.number).padStart(2, "0")}
                </span>
              </div>
              <span className="reader-cover-footer">{chapter.tag} · MPSI · MP2I</span>
            </div>
          </div>
        </div>
      </section>

      <section className="maths-section">
        <div className="container">
          <div className="reader-paper maths-paper">
            <div className="reader-paper-head">
              <span className="reader-paper-brand">
                <span className="study-brand-mark">M</span> MEDIL COURS
              </span>
              <span>
                Chapitre {String(chapter.number).padStart(2, "0")} · {chapter.tag}
              </span>
            </div>

            <div className="reader-intro maths-intro">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                Chapitre {String(chapter.number).padStart(2, "0")} · {chapter.tag}
              </p>
              <h2>{chapter.title}</h2>
              {chapter.subtitle ? <p className="maths-chapter-subtitle">{chapter.subtitle}</p> : null}
              <div className="objectives maths-objectives">
                <p>
                  <Icon name="target" /> Objectifs du chapitre
                </p>
                <ul>
                  {chapter.objectives.map((objective) => (
                    <li key={objective}>
                      <Icon name="check" /> {objective}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {chapter.sections.map((section) => (
              <section
                className="reader-block maths-block"
                id={`${chapter.id}-${section.id}`}
                key={section.id}
              >
                <div className="reader-block-kicker">{section.kicker}</div>
                <h3>{section.title}</h3>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} dangerouslySetInnerHTML={{ __html: renderRichText(paragraph) }} />
                ))}
                {section.figure ? <MathsFigure kind={section.figure} /> : null}
                <div className="reader-formula">
                  <Tex expression={section.formula} display />
                </div>
                <div className="reader-note">
                  <span className="reader-note-icon">
                    <Icon name="lightbulb" />
                  </span>
                  <p>
                    <strong>À retenir.</strong>{" "}
                    <span dangerouslySetInnerHTML={{ __html: renderRichText(section.note) }} />
                  </p>
                </div>
              </section>
            ))}

            <div className="reader-pager">
              {previous ? (
                <Link className="reader-pager-link" href={mathsChapterPath(previous)}>
                  <Icon name="arrowLeft" />
                  <span>
                    <small>Chapitre {String(previous.number).padStart(2, "0")}</small>
                    {previous.title}
                  </span>
                </Link>
              ) : (
                <Link className="reader-pager-link" href={MATHS_COMMUN_COURSE.path}>
                  <Icon name="arrowLeft" />
                  <span>
                    <small>Maths MPSI / MP2I</small>
                    Tous les chapitres
                  </span>
                </Link>
              )}

              {next ? (
                <Link className="reader-pager-link reader-pager-link--next" href={mathsChapterPath(next)}>
                  <Icon name="arrowRight" />
                  <span>
                    <small>Chapitre {String(next.number).padStart(2, "0")}</small>
                    {next.title}
                  </span>
                </Link>
              ) : (
                <Link className="reader-pager-link reader-pager-link--next" href={MATHS_COMMUN_COURSE.path}>
                  <Icon name="arrowRight" />
                  <span>
                    <small>Fin du cours</small>
                    Tous les chapitres
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
