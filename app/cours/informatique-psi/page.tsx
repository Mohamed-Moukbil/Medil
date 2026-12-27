import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  INFORMATIQUE_PSI_CHAPTERS,
  INFORMATIQUE_PSI_COURSE,
  INFORMATIQUE_PSI_SEMESTERS,
  informatiquePSIChapterPath,
} from "@/lib/content/informatique-psi";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";
import { CourseLibrarySaveButton } from "@/components/content/course-library-save-button";

const PATH = INFORMATIQUE_PSI_COURSE.path;

export const metadata: Metadata = buildMetadata({
  title: INFORMATIQUE_PSI_COURSE.title,
  description: INFORMATIQUE_PSI_COURSE.description,
  path: PATH,
  type: "article",
});

export default function InformatiquePSIPage() {
  const firstChapter = INFORMATIQUE_PSI_CHAPTERS[0];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Informatique PSI", path: PATH },
          ]),
          learningResourceJsonLd({
            name: INFORMATIQUE_PSI_COURSE.title,
            description: toPlainText(INFORMATIQUE_PSI_COURSE.description, 300),
            path: PATH,
            resourceType: "Cours",
            subject: "Informatique",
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
            <p className="maths-course-kicker">Cours · Informatique · PSI</p>
            <h1>
              Informatique <span className="serif-italic">PSI.</span>
            </h1>
            <p className="maths-course-lead">{INFORMATIQUE_PSI_COURSE.description}</p>
            <div className="maths-course-facts">
              <span>
                <strong>{INFORMATIQUE_PSI_COURSE.chapterCount}</strong>
                <small>chapitres</small>
              </span>
              <span>
                <strong>2</strong>
                <small>semestres</small>
              </span>
              <span>
                <strong>{INFORMATIQUE_PSI_COURSE.themeCount}</strong>
                <small>thèmes</small>
              </span>
              <span>
                <strong>PSI</strong>
                <small>programme officiel</small>
              </span>
            </div>
            <div className="maths-course-actions">
              <CourseLibrarySaveButton path={PATH} />
              <Link className="btn btn--dark" href={informatiquePSIChapterPath(firstChapter)}>
                Commencer le cours <Icon name="arrowRight" />
              </Link>
            </div>
          </header>

          <div className="maths-course-intro">
            <p>
              Ce cours suit l’ordre du programme d’informatique PSI. Chaque chapitre conserve la
              même structure : le socle de définitions et d’intuitions, les résultats centraux avec
              leurs démonstrations, les algorithmes en code, puis les méthodes, les pièges et les
              exercices.
            </p>
          </div>

          {INFORMATIQUE_PSI_SEMESTERS.map((semester) => (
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
                    <Link className="maths-course-row" href={informatiquePSIChapterPath(chapter)}>
                      <span className="maths-course-row-num">
                        {String(chapter.number).padStart(2, "0")}
                      </span>
                      <span className="maths-course-row-body">
                        <span className="maths-course-row-kicker">
                          Thème {chapter.theme} · {chapter.themeTitle}
                        </span>
                        <span className="maths-course-row-title">{chapter.title}</span>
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
              href={informatiquePSIChapterPath(firstChapter)}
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
