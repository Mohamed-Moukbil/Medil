import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Tex } from "@/components/tex";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  PHYSIQUE_CHIMIE_MPSI_CHAPTERS,
  PHYSIQUE_CHIMIE_MPSI_COURSE,
  getPhysiqueChimieChapter,
  getPhysiqueChimieChapterNeighbours,
  getPhysiqueChimieChapterParent,
  physiqueChimieChapterPath,
} from "@/lib/content/physique-chimie-mpsi";
import { MathsRichCourse } from "@/components/content/maths-rich-course";
import { ChapterReferenceExercises } from "@/components/content/chapter-reference-exercises";
import { loadPhysiqueRichChapter } from "@/lib/content/physique-rich-chapters";
import { renderRichText } from "@/lib/content/rich-text";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";
import { CourseLibrarySaveButton } from "@/components/content/course-library-save-button";

type ChapterPageProps = {
  params: Promise<{ chapter: string }>;
};

export function generateStaticParams() {
  return PHYSIQUE_CHIMIE_MPSI_CHAPTERS.map((chapter) => ({ chapter: chapter.id }));
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapter: chapterId } = await params;
  const chapter = getPhysiqueChimieChapter(chapterId);
  if (!chapter) return {};

  return buildMetadata({
    title: `${chapter.title} — Physique-chimie MPSI`,
    description: toPlainText(
      `Section ${chapter.number} du programme officiel de physique-chimie MPSI, thème ${chapter.theme} : ${chapter.themeTitle}.`,
      300,
    ),
    path: physiqueChimieChapterPath(chapter),
    type: "article",
  });
}

export default async function PhysiqueChimieChapterPage({ params }: ChapterPageProps) {
  const { chapter: chapterId } = await params;
  const chapter = getPhysiqueChimieChapter(chapterId);
  if (!chapter) notFound();

  const { previous, next } = getPhysiqueChimieChapterNeighbours(chapter.id);
  const parent = getPhysiqueChimieChapterParent(chapter.id);
  const parts = (chapter.parts ?? [])
    .map((id) => getPhysiqueChimieChapter(id))
    .filter((part): part is NonNullable<typeof part> => part !== null);
  const richContent = chapter.richContent ?? (await loadPhysiqueRichChapter(chapter.id));
  const sectionCount =
    richContent?.sections.length ?? chapter.richSectionCount ?? chapter.sections.length;
  const programmeUrl = PHYSIQUE_CHIMIE_MPSI_COURSE.sources[0]?.url;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Physique-chimie MPSI", path: PHYSIQUE_CHIMIE_MPSI_COURSE.path },
            { name: chapter.title, path: physiqueChimieChapterPath(chapter) },
          ]),
          learningResourceJsonLd({
            name: `${chapter.title} — Physique-chimie MPSI`,
            description: toPlainText(
              `Section ${chapter.number} du programme officiel de physique-chimie MPSI, thème ${chapter.theme}.`,
              300,
            ),
            path: physiqueChimieChapterPath(chapter),
            resourceType: "Cours",
            subject: "Physique-chimie",
            level: "MPSI",
            datePublished: "2026-12-09",
          }),
        ]}
      />
      <ReadingProgress />

      <article className="maths-course maths-chapter">
        <div className="container maths-course-shell">
          <Link className="back-link" href={PHYSIQUE_CHIMIE_MPSI_COURSE.path}>
            <Icon name="arrowLeft" /> Tous les chapitres
          </Link>

          {parent ? (
            <p className="maths-course-parent">
              Section rattachée à{" "}
              <Link href={physiqueChimieChapterPath(parent)}>
                {parent.number} · {parent.title}
              </Link>
            </p>
          ) : null}

          <header className="maths-course-head">
            <p className="maths-course-kicker">
              Section {chapter.number} · Thème {chapter.theme} · {chapter.themeTitle}
            </p>
            <h1>{chapter.title}</h1>
            <p className="maths-course-lead">
              Programme officiel de physique-chimie MPSI — semestre {chapter.semester}, thème{" "}
              {chapter.theme}.
            </p>
            <div className="maths-course-facts">
              <span>
                <strong>{sectionCount}</strong>
                <small>section{sectionCount === 1 ? "" : "s"}</small>
              </span>
              <span>
                <strong>{chapter.number}</strong>
                <small>programme</small>
              </span>
              <span>
                <strong>Thème {chapter.theme}</strong>
                <small>{chapter.themeTitle}</small>
              </span>
              <span>
                <strong>S{chapter.semester}</strong>
                <small>semestre</small>
              </span>
            </div>
            <div className="maths-course-actions">
              <CourseLibrarySaveButton path={physiqueChimieChapterPath(chapter)} />
              {programmeUrl ? (
                <a
                  className="btn btn--outline"
                  href={programmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Programme officiel <Icon name="arrowUpRight" />
                </a>
              ) : null}
            </div>
          </header>

          <div className="maths-chapter-objectives">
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

          {richContent ? (
            <MathsRichCourse content={richContent} />
          ) : (
            chapter.sections.map((section) => (
            <section
              className="maths-section-block"
              id={`${chapter.id}-${section.id}`}
              key={section.id}
            >
              <header className="maths-section-side">
                <span className="maths-section-kicker">{section.kicker}</span>
                <h2>{section.title}</h2>
              </header>

              <div className="maths-section-main">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} dangerouslySetInnerHTML={{ __html: renderRichText(paragraph) }} />
                ))}
                {section.formula ? (
                  <div className="reader-formula">
                    <Tex expression={section.formula} display />
                  </div>
                ) : null}
                <div className="reader-note">
                  <span className="reader-note-icon">
                    <Icon name="lightbulb" />
                  </span>
                  <p>
                    <strong>À retenir.</strong>{" "}
                    <span dangerouslySetInnerHTML={{ __html: renderRichText(section.note) }} />
                  </p>
                </div>
              </div>
            </section>
            ))
          )}

          {parts.length > 0 ? (
            <section className="maths-course-sources">
              <div className="maths-course-semester-head">
                <div>
                  <p className="maths-course-kicker">Découpage officiel</p>
                  <h2>Sections rattachées.</h2>
                </div>
              </div>
              <ol className="maths-course-list">
                {parts.map((part) => (
                  <li key={part.id}>
                    <Link
                      className="maths-course-row maths-course-row--compact"
                      href={physiqueChimieChapterPath(part)}
                    >
                      <span className="maths-course-row-num">{part.number}</span>
                      <span className="maths-course-row-body">
                        <span className="maths-course-row-kicker">
                          Thème {part.theme} · {part.themeTitle}
                        </span>
                        <span className="maths-course-row-title">{part.title}</span>
                      </span>
                      <span className="maths-course-row-meta">
                        {part.richSectionCount ?? part.sections.length} section{(part.richSectionCount ?? part.sections.length) === 1 ? "" : "s"}
                      </span>
                      <Icon name="arrowRight" />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <ChapterReferenceExercises
            chapterId={chapter.id}
            subject="Physique"
            level="MPSI"
            courseLabel="Physique-chimie MPSI"
          />

          <nav className="maths-course-pager" aria-label="Navigation entre les chapitres">
            {previous ? (
              <Link className="maths-course-pager-link" href={physiqueChimieChapterPath(previous)}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Section {previous.number}</small>
                  {previous.title}
                </span>
              </Link>
            ) : (
              <Link className="maths-course-pager-link" href={PHYSIQUE_CHIMIE_MPSI_COURSE.path}>
                <Icon name="arrowLeft" />
                <span>
                  <small>Physique-chimie MPSI</small>
                  Tous les chapitres
                </span>
              </Link>
            )}

            {next ? (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={physiqueChimieChapterPath(next)}
              >
                <span>
                  <small>Section {next.number}</small>
                  {next.title}
                </span>
                <Icon name="arrowRight" />
              </Link>
            ) : (
              <Link
                className="maths-course-pager-link maths-course-pager-link--next"
                href={PHYSIQUE_CHIMIE_MPSI_COURSE.path}
              >
                <span>
                  <small>Fin du programme</small>
                  Tous les chapitres
                </span>
                <Icon name="arrowRight" />
              </Link>
            )}
          </nav>
        </div>
      </article>
    </>
  );
}
