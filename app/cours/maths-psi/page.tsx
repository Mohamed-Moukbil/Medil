import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  MATHS_PSI_COURSE,
  MATHS_PSI_SEMESTERS,
  mathsPsiChapterPath,
} from "@/lib/content/maths-psi";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";
import { CourseLibrarySaveButton } from "@/components/content/course-library-save-button";

const PATH = MATHS_PSI_COURSE.path;

export const metadata: Metadata = buildMetadata({
  title: MATHS_PSI_COURSE.title,
  description: MATHS_PSI_COURSE.description,
  path: PATH,
  type: "article",
});

export default function MathsPsiPage() {
  const firstChapter = MATHS_PSI_SEMESTERS[0].chapters[0];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Maths PSI", path: PATH },
          ]),
          learningResourceJsonLd({
            name: MATHS_PSI_COURSE.title,
            description: toPlainText(MATHS_PSI_COURSE.description, 300),
            path: PATH,
            resourceType: "Cours",
            subject: "Mathématiques",
            level: "PSI",
            datePublished: "2026-12-27",
          }),
        ]}
      />
      <ReadingProgress />

      <section className="maths-course">
        <div className="container maths-course-shell">
          <Link className="back-link" href="/cours">
            <Icon name="arrowLeft" /> Tous les cours
          </Link>

          <header className="maths-course-head">
            <p className="maths-course-kicker">Cours · Mathématiques · PSI</p>
            <h1>
              Mathématiques <span className="serif-italic">PSI.</span>
            </h1>
            <p className="maths-course-lead">{MATHS_PSI_COURSE.description}</p>
            <div className="maths-course-facts">
              <span>
                <strong>{MATHS_PSI_COURSE.chapterCount}</strong>
                <small>chapitres</small>
              </span>
              <span>
                <strong>2</strong>
                <small>semestres</small>
              </span>
              <span>
                <strong>{MATHS_PSI_COURSE.duration}</strong>
                <small>de lecture</small>
              </span>
              <span>
                <strong>PSI</strong>
                <small>programme officiel</small>
              </span>
            </div>
            <div className="maths-course-actions">
              <CourseLibrarySaveButton path={PATH} />
              <Link className="btn btn--dark" href={mathsPsiChapterPath(firstChapter)}>
                Commencer le cours <Icon name="arrowRight" />
              </Link>
            </div>
          </header>

          <div className="maths-course-intro">
            <p>
              Ce cours suit l’ordre du programme de mathématiques PSI. Chaque chapitre conserve la
              même structure : le socle de définitions et d’intuitions, les résultats centraux avec
              leurs démonstrations, puis les méthodes, les pièges et les figures.
            </p>
          </div>

          {MATHS_PSI_SEMESTERS.map((semester) => (
            <section className="maths-course-semester" key={semester.number}>
              <header className="maths-course-semester-head">
                <div>
                  <p className="maths-course-kicker">{semester.eyebrow}</p>
                  <h2>{semester.title}</h2>
                </div>
                <span>
                  {semester.chapters.length} chapitre{semester.chapters.length === 1 ? "" : "s"}
                </span>
              </header>

              <ol className="maths-course-list">
                {semester.chapters.map((chapter) => (
                  <li key={chapter.id}>
                    <Link className="maths-course-row" href={mathsPsiChapterPath(chapter)}>
                      <span className="maths-course-row-num">
                        {String(chapter.number).padStart(2, "0")}
                      </span>
                      <span className="maths-course-row-body">
                        <span className="maths-course-row-kicker">{chapter.tag}</span>
                        <span className="maths-course-row-title">{chapter.title}</span>
                        {chapter.subtitle ? (
                          <span className="maths-course-row-subtitle">{chapter.subtitle}</span>
                        ) : null}
                      </span>
                      <span className="maths-course-row-meta">
                        {chapter.richSectionCount ?? chapter.sections.length} sections
                      </span>
                      <Icon name="arrowRight" />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <nav className="maths-course-pager" aria-label="Navigation du cours">
            <Link className="maths-course-pager-link" href="/cours">
              <Icon name="arrowLeft" />
              <span>
                <small>Bibliothèque</small>
                Tous les cours
              </span>
            </Link>
            <Link
              className="maths-course-pager-link maths-course-pager-link--next"
              href={mathsPsiChapterPath(firstChapter)}
            >
              <span>
                <small>Commencer</small>
                Chapitre 1
              </span>
              <Icon name="arrowRight" />
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
