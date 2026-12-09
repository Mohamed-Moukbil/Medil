import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  PHYSIQUE_CHIMIE_MPSI_CHAPTERS,
  PHYSIQUE_CHIMIE_MPSI_COURSE,
  PHYSIQUE_CHIMIE_MPSI_SEMESTERS,
  physiqueChimieChapterPath,
} from "@/lib/content/physique-chimie-mpsi";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";

const PATH = PHYSIQUE_CHIMIE_MPSI_COURSE.path;

export const metadata: Metadata = buildMetadata({
  title: PHYSIQUE_CHIMIE_MPSI_COURSE.title,
  description: PHYSIQUE_CHIMIE_MPSI_COURSE.description,
  path: PATH,
  type: "article",
});

export default function PhysiqueChimieMpsiPage() {
  const firstChapter = PHYSIQUE_CHIMIE_MPSI_CHAPTERS[0];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Physique-chimie MPSI", path: PATH },
          ]),
          learningResourceJsonLd({
            name: PHYSIQUE_CHIMIE_MPSI_COURSE.title,
            description: toPlainText(PHYSIQUE_CHIMIE_MPSI_COURSE.description, 300),
            path: PATH,
            resourceType: "Cours",
            subject: "Physique-chimie",
            level: "MPSI",
            datePublished: "2026-12-09",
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
            <p className="maths-course-kicker">Cours · Physique-chimie · MPSI</p>
            <h1>
              Physique-chimie <span className="serif-italic">MPSI.</span>
            </h1>
            <p className="maths-course-lead">{PHYSIQUE_CHIMIE_MPSI_COURSE.description}</p>
            <div className="maths-course-facts">
              <span>
                <strong>{PHYSIQUE_CHIMIE_MPSI_COURSE.chapterCount}</strong>
                <small>chapitres</small>
              </span>
              <span>
                <strong>2</strong>
                <small>semestres</small>
              </span>
              <span>
                <strong>{PHYSIQUE_CHIMIE_MPSI_COURSE.themeCount}</strong>
                <small>thèmes</small>
              </span>
              <span>
                <strong>Programme officiel</strong>
                <small>référence BO 2021</small>
              </span>
            </div>
            <div className="maths-course-actions">
              <Link className="btn btn--dark" href={physiqueChimieChapterPath(firstChapter)}>
                Commencer le programme <Icon name="arrowRight" />
              </Link>
            </div>
          </header>

          <div className="maths-course-intro">
            <p>
              Ce parcours suit l’ordre du programme officiel de physique-chimie MPSI. Chaque
              section numérotée du Bulletin officiel a son chapitre : ondes et signaux, mouvements
              et interactions, énergie, constitution et transformations de la matière.
            </p>
          </div>

          {PHYSIQUE_CHIMIE_MPSI_SEMESTERS.map((semester) => (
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
                    <Link className="maths-course-row" href={physiqueChimieChapterPath(chapter)}>
                      <span className="maths-course-row-num">
                        {String(
                          PHYSIQUE_CHIMIE_MPSI_CHAPTERS.indexOf(chapter) + 1,
                        ).padStart(2, "0")}
                      </span>
                      <span className="maths-course-row-body">
                        <span className="maths-course-row-kicker">
                          Section {chapter.number} · Thème {chapter.theme} · {chapter.themeTitle}
                        </span>
                        <span className="maths-course-row-title">{chapter.title}</span>
                      </span>
                      <span className="maths-course-row-meta">
                        {chapter.parts
                          ? `${chapter.parts.length} section${chapter.parts.length === 1 ? "" : "s"}`
                          : `${chapter.sections.length} partie${chapter.sections.length === 1 ? "" : "s"}`}
                      </span>
                      <Icon name="arrowRight" />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <section className="maths-course-sources">
            <div className="maths-course-semester-head">
              <div>
                <p className="maths-course-kicker">Pour aller plus loin</p>
                <h2>Les sources du programme.</h2>
              </div>
            </div>
            <p className="maths-course-intro">
              Les intitulés reprennent le programme officiel de physique-chimie MPSI. Les liens
              ci-dessous ouvrent le texte de référence.
            </p>
            <div className="maths-source-grid">
              {PHYSIQUE_CHIMIE_MPSI_COURSE.sources.map((source) => (
                <a
                  className="maths-source-card"
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={source.name}
                >
                  <span>{source.name}</span>
                  <small>{source.label}</small>
                  <Icon name="arrowUpRight" />
                </a>
              ))}
            </div>
            <div className="maths-source-links">
              <Link href="/cours">
                <Icon name="book" /> Retour à la bibliothèque
              </Link>
            </div>
          </section>

          <nav className="maths-course-pager" aria-label="Navigation du programme">
            <Link className="maths-course-pager-link" href="/cours">
              <Icon name="arrowLeft" />
              <span>
                <small>Bibliothèque</small>
                Tous les cours
              </span>
            </Link>
            <Link
              className="maths-course-pager-link maths-course-pager-link--next"
              href={physiqueChimieChapterPath(firstChapter)}
            >
              <span>
                <small>Commencer</small>
                {firstChapter.title}
              </span>
              <Icon name="arrowRight" />
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
