import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Tex } from "@/components/tex";
import { MathsFigure } from "@/components/content/maths-figures";
import { ReadingProgress } from "@/components/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  MATHS_COMMUN_COURSE,
  MATHS_COMMUN_SEMESTERS,
} from "@/lib/content/maths-commun-mpsi-mp2i";
import { renderRichText } from "@/lib/content/rich-text";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";

const PATH = MATHS_COMMUN_COURSE.path;

export const metadata: Metadata = buildMetadata({
  title: MATHS_COMMUN_COURSE.title,
  description: MATHS_COMMUN_COURSE.description,
  path: PATH,
  type: "article",
});

function chapterAnchor(number: number) {
  return `chapitre-${number}`;
}

function MathsTocList({ semesters }: { semesters: typeof MATHS_COMMUN_SEMESTERS }) {
  return (
    <>
      {semesters.map((semester) => (
        <div className="maths-toc-group" key={semester.number}>
          <p className="maths-toc-semester">
            {semester.title}
            <span>{semester.eyebrow}</span>
          </p>
          {semester.chapters.map((chapter) => (
            <a className="maths-toc-link" href={`#${chapterAnchor(chapter.number)}`} key={chapter.id}>
              <span>{String(chapter.number).padStart(2, "0")}</span>
              {chapter.title}
            </a>
          ))}
        </div>
      ))}
    </>
  );
}

export default function MathsMpsiMp2iPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Cours", path: "/cours" },
            { name: "Maths MPSI / MP2I", path: PATH },
          ]),
          learningResourceJsonLd({
            name: MATHS_COMMUN_COURSE.title,
            description: toPlainText(MATHS_COMMUN_COURSE.description, 300),
            path: PATH,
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
          <Link className="back-link" href="/cours">
            <Icon name="arrowLeft" /> Tous les cours
          </Link>
          <div className="reader-hero-grid">
            <div className="reader-hero-copy">
              <div className="reader-badges">
                <span className="reader-badge reader-badge--lime">Maths</span>
                <span className="reader-badge">MPSI · MP2I</span>
                <span className="reader-badge">Programme commun</span>
              </div>
              <h1>
                Mathématiques
                <br />
                <span className="serif-italic">MPSI · MP2I.</span>
              </h1>
              <p>{MATHS_COMMUN_COURSE.description}</p>
              <div className="reader-meta">
                <span>
                  <Icon name="layers" /> {MATHS_COMMUN_COURSE.chapterCount} chapitres
                </span>
                <span>
                  <Icon name="clock" /> {MATHS_COMMUN_COURSE.duration} de lecture
                </span>
                <span>
                  <Icon name="book" /> 2 semestres
                </span>
              </div>
              <div className="reader-hero-actions">
                <a className="btn btn--lime" href={`#${chapterAnchor(1)}`}>
                  <Icon name="arrowRight" /> Commencer le cours
                </a>
              </div>
            </div>

            <div className="reader-cover cover--lime">
              <span className="reader-cover-label">MEDIL COURS · ÉDITION 2026</span>
              <div className="reader-cover-equation">
                <Tex expression={MATHS_COMMUN_COURSE.formula} display />
              </div>
              <span className="reader-cover-footer">MPSI · MP2I · 20 CHAPITRES</span>
            </div>
          </div>
        </div>
      </section>

      <section className="maths-section">
        <div className="container maths-layout">
          <aside className="maths-sidebar">
            <nav className="maths-toc" aria-label="Sommaire du cours de mathématiques">
              <p className="maths-toc-title">Sommaire</p>
              <MathsTocList semesters={MATHS_COMMUN_SEMESTERS} />
            </nav>
            <div className="maths-sidebar-note">
              <Icon name="checkCircle" />
              <p>
                20 chapitres, 60 sections et 12 figures.
                <span>Dernière mise à jour : décembre 2026.</span>
              </p>
            </div>
          </aside>

          <div className="maths-main">
            <details className="maths-toc-mobile">
              <summary>Sommaire du cours</summary>
              <MathsTocList semesters={MATHS_COMMUN_SEMESTERS} />
            </details>

            <div className="reader-paper maths-paper">
              <div className="reader-paper-head">
                <span className="reader-paper-brand">
                  <span className="study-brand-mark">M</span> MEDIL COURS
                </span>
                <span>Maths · MPSI / MP2I · Programme commun</span>
              </div>

              <div className="reader-intro maths-intro">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Le cours complet
                </p>
                <h2>Deux semestres, vingt chapitres, une seule progression.</h2>
                <p>
                  Ce cours suit l’ordre du programme commun de mathématiques MPSI / MP2I. Chaque
                  chapitre conserve la même structure : le socle de définitions et d’intuitions, le
                  résultat central avec sa démonstration, puis les méthodes, les pièges et les
                  figures. Les figures servent à fixer les objets avant les calculs.
                </p>
                <p>
                  Le programme officiel reste la référence. Les cours complémentaires des auteurs
                  et les banques d’exercices sont proposés en fin de parcours pour aller plus loin.
                </p>

                <div className="maths-programme-grid">
                  <div className="maths-programme-card">
                    <span className="maths-programme-index">01</span>
                    <strong>{MATHS_COMMUN_COURSE.chapterCount} chapitres</strong>
                    <p>Le programme officiel découpé dans l’ordre, du raisonnement aux fonctions de deux variables.</p>
                  </div>
                  <div className="maths-programme-card">
                    <span className="maths-programme-index">02</span>
                    <strong>60 sections</strong>
                    <p>Trois sections par chapitre : socle, résultat central, méthode et vigilance.</p>
                  </div>
                  <div className="maths-programme-card">
                    <span className="maths-programme-index">03</span>
                    <strong>12 figures</strong>
                    <p>Des schémas commentés pour les ensembles, le plan complexe, les suites, les matrices et les surfaces.</p>
                  </div>
                </div>
              </div>

              {MATHS_COMMUN_SEMESTERS.map((semester) => (
                <section
                  className="maths-semester"
                  key={semester.number}
                  aria-labelledby={`semestre-${semester.number}`}
                >
                  <header className="maths-semester-head">
                    <span className="maths-semester-index" aria-hidden="true">
                      {String(semester.number).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="eyebrow">
                        <span className="eyebrow-dot" />
                        {semester.eyebrow}
                      </p>
                      <h2 id={`semestre-${semester.number}`}>{semester.title}</h2>
                    </div>
                    <span className="maths-semester-count">{semester.chapters.length} chapitres</span>
                  </header>

                  {semester.chapters.map((chapter) => (
                    <article className="maths-chapter" id={chapterAnchor(chapter.number)} key={chapter.id}>
                      <header className="maths-chapter-head">
                        <div className="maths-chapter-meta">
                          <span className="maths-chapter-index">
                            Chapitre {String(chapter.number).padStart(2, "0")}
                          </span>
                          <span className="maths-chapter-tag">{chapter.tag}</span>
                        </div>
                        <h2>{chapter.title}</h2>
                        {chapter.subtitle ? (
                          <p className="maths-chapter-subtitle">{chapter.subtitle}</p>
                        ) : null}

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
                      </header>

                      {chapter.sections.map((section) => (
                        <section
                          className="reader-block maths-block"
                          id={`${chapter.id}-${section.id}`}
                          key={section.id}
                        >
                          <div className="reader-block-kicker">{section.kicker}</div>
                          <h3>{section.title}</h3>
                          {section.paragraphs.map((paragraph, index) => (
                            <p
                              key={index}
                              dangerouslySetInnerHTML={{ __html: renderRichText(paragraph) }}
                            />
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
                    </article>
                  ))}
                </section>
              ))}

              <div className="maths-sources">
                <p className="eyebrow">
                  <span className="eyebrow-dot" />
                  Pour aller plus loin
                </p>
                <h2>Les sources du cours.</h2>
                <p>
                  Le cours Medil est une rédaction originale qui suit le programme officiel. Les
                  liens ci-dessous ouvrent les cours et les ressources des auteurs.
                </p>
                <div className="maths-source-grid">
                  {MATHS_COMMUN_COURSE.sources.map((source) => (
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
              </div>

              <div className="reader-pager">
                <Link className="reader-pager-link" href="/cours">
                  <Icon name="arrowLeft" />
                  <span>
                    <small>Bibliothèque</small>
                    Tous les cours
                  </span>
                </Link>
                <a className="reader-pager-link reader-pager-link--next" href={`#${chapterAnchor(1)}`}>
                  <Icon name="arrowRight" />
                  <span>
                    <small>Revenir au début</small>
                    Chapitre 1
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
