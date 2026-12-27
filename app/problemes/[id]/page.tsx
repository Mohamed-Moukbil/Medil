import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { Tex } from "@/components/tex";
import { JsonLd } from "@/components/seo/json-ld";
import {
  PracticeAlignedCourse,
  PracticeDifficultyBadge,
  PracticeLevelChips,
  PracticeSourceBadge,
} from "@/components/content/practice-badges";
import { PracticeProblemCard } from "@/components/content/practice-problem-card";
import {
  getPracticeProblem,
  getRelatedPracticeProblems,
} from "@/lib/content/practice-problems";
import {
  difficultyLabel,
  getPracticeSource,
  type PracticeProblem,
} from "@/lib/content/practice-types";
import { renderRichText } from "@/lib/content/rich-text";
import { formatProblemSize, TROESCH_SOURCE_PAGE_URL } from "@/lib/content/troesch-problems";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd, toPlainText } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const problem = getPracticeProblem(id);
  if (!problem) return {};

  return buildMetadata({
    title: `${problem.title} — Problème ${problem.subject} ${problem.levels.join(" / ")} corrigé`,
    description: toPlainText(problem.teaser, 300),
    path: `/problemes/${problem.id}`,
    type: "article",
  });
}

const IGNORED_SOURCES = new Set(["?", "–", "-", "Je ne sais plus"]);

function ProblemDetail({ problem }: { problem: PracticeProblem }) {
  const isPdf = problem.kind === "pdf";
  const source = getPracticeSource(problem.source);
  const related = getRelatedPracticeProblems(problem, 4);
  const sourceUrl =
    problem.url ?? (source.url.startsWith("http") ? source.url : TROESCH_SOURCE_PAGE_URL);
  const numberMatch = /^prob(\d+)$/.exec(problem.id);
  const number = numberMatch ? String(Number(numberMatch[1])).padStart(2, "0") : null;
  const reference = problem.origin && !IGNORED_SOURCES.has(problem.origin.trim()) ? problem.origin : null;

  return (
    <>
      <section className="page-hero page-hero--problem-detail practice-detail-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <Link className="back-link" href="/problemes">
              <Icon name="arrowLeft" /> Tous les problèmes
            </Link>
            <div className="practice-detail-badges">
              <PracticeSourceBadge sourceId={problem.source} />
              <PracticeDifficultyBadge difficulty={problem.difficulty} />
              <span className="reader-badge">{problem.subject}</span>
              <PracticeLevelChips levels={problem.levels} />
            </div>
            <h1>{problem.title}</h1>
            <p className="page-hero-description">{problem.teaser}</p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="clock" /> {problem.duration}
              </span>
              <span className="hero-meta-pill">
                <Icon name="target" /> Difficulté {problem.difficulty}/5 ·{" "}
                {difficultyLabel(problem.difficulty)}
              </span>
              <span className="hero-meta-pill">
                <Icon name="book" /> {problem.theme}
              </span>
              {isPdf && problem.pages ? (
                <span className="hero-meta-pill">
                  <Icon name="file" /> {problem.pages} pages
                  {problem.bytes ? ` · ${formatProblemSize(problem.bytes)}` : ""}
                </span>
              ) : problem.hasCorrection ? (
                <span className="hero-meta-pill">
                  <Icon name="checkCircle" /> Corrigé pas à pas
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section practice-detail-section">
        <div className="container">
          <div className="practice-detail-layout">
            <div className="practice-detail-main">
              {isPdf ? (
                <div className="problem-pdf-card">
                  <div className="problem-pdf-head">
                    <div>
                      <p className="eyebrow">
                        <span className="eyebrow-dot" /> Énoncé &amp; corrigé
                      </p>
                      <h2>{problem.title}</h2>
                      <p>
                        PDF d’origine · {problem.pages ?? "—"} pages
                        {problem.bytes ? ` · ${formatProblemSize(problem.bytes)}` : ""}
                      </p>
                    </div>
                    <div className="paper-pdf-actions">
                      {problem.pdfUrl ? (
                        <a
                          className="btn btn--dark"
                          href={problem.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon name="file" /> Ouvrir le PDF
                        </a>
                      ) : null}
                      <a
                        className="btn btn--outline"
                        href={sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon name="link" /> Page source
                      </a>
                    </div>
                  </div>
                  <div className="problem-pdf-body">
                    <span className="problem-pdf-icon" aria-hidden="true">
                      <Icon name="file" />
                    </span>
                    <h3>Énoncé et corrigé dans un seul PDF</h3>
                    <p>
                      Le fichier source contient l’énoncé de ce problème et son corrigé sur{" "}
                      {problem.pages ?? "plusieurs"} pages. Ouvre-le dans un nouvel onglet pour le
                      lire ou l’enregistrer.
                    </p>
                    {problem.pdfUrl ? (
                      <a
                        className="problem-pdf-url"
                        href={problem.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {problem.pdfUrl}
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : (
                <div className="practice-detail-card">
                  <div className="practice-detail-statement">
                    <p className="eyebrow">
                      <span className="eyebrow-dot" /> Énoncé du problème
                    </p>
                    <div
                      className="exercise-statement"
                      dangerouslySetInnerHTML={{
                        __html: renderRichText(problem.statement ?? problem.teaser),
                      }}
                    />
                    {problem.hint ? (
                      <details className="practice-hint">
                        <summary>
                          <Icon name="lightbulb" /> Indice
                        </summary>
                        <p dangerouslySetInnerHTML={{ __html: renderRichText(problem.hint) }} />
                      </details>
                    ) : null}
                  </div>
                  {(problem.solution?.length ?? 0) > 0 ? (
                    <div className="solution-panel practice-solution">
                      <p className="eyebrow">
                        <span className="eyebrow-dot" /> Correction guidée
                      </p>
                      <div className="full-solution">
                        {(problem.solution ?? []).map((step, index) => (
                          <div className="full-solution-step" key={index}>
                            <span className="solution-step-number">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <h3>{step.title}</h3>
                              <p dangerouslySetInnerHTML={{ __html: renderRichText(step.text) }} />
                              {step.equation ? (
                                <div className="solution-equation">
                                  <Tex expression={step.equation} display />
                                </div>
                              ) : null}
                            </div>
                          </div>
                        ))}
                        {problem.answer ? (
                          <div className="final-answer">
                            <span>
                              <Icon name="checkCircle" /> Réponse finale
                            </span>
                            <div>
                              <Tex expression={problem.answer} display />
                            </div>
                          </div>
                        ) : null}
                        <div className="solution-verified">
                          <Icon name="checkCircle" /> Relu et vérifié par l’équipe Medil
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            <aside className="practice-detail-aside">
              <div className="practice-fact-card">
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> Fiche du problème
                </p>
                <h2>Repères</h2>
                <dl className="practice-facts">
                  {number ? (
                    <div>
                      <dt>Numéro</dt>
                      <dd>Problème {number}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt>Matière</dt>
                    <dd>{problem.subject}</dd>
                  </div>
                  <div>
                    <dt>Filières</dt>
                    <dd>{problem.levels.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>Thème</dt>
                    <dd>{problem.theme}</dd>
                  </div>
                  <div>
                    <dt>Durée</dt>
                    <dd>{problem.duration}</dd>
                  </div>
                  <div>
                    <dt>Difficulté</dt>
                    <dd>
                      {problem.difficulty}/5 · {difficultyLabel(problem.difficulty)}
                    </dd>
                  </div>
                  {isPdf && problem.pages ? (
                    <div>
                      <dt>Pages</dt>
                      <dd>{problem.pages}</dd>
                    </div>
                  ) : null}
                  {reference ? (
                    <div className="practice-facts-wide">
                      <dt>Source / origine</dt>
                      <dd>{reference}</dd>
                    </div>
                  ) : null}
                </dl>

                <PracticeAlignedCourse
                  subject={problem.subject}
                  levels={problem.levels}
                  chapters={problem.chapters}
                />

                <a
                  className="btn btn--outline btn--full"
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="link" /> Site source
                </a>
                <Link className="btn btn--dark btn--full" href="/problemes">
                  Tous les problèmes <Icon name="arrowRight" />
                </Link>
              </div>
            </aside>
          </div>

          {related.length > 0 ? (
            <section className="practice-related" aria-labelledby="problem-related-title">
              <div className="practice-related-head">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" /> Même thème
                  </p>
                  <h2 id="problem-related-title">Dans « {problem.theme} »</h2>
                </div>
                <Link
                  className="text-link text-link--dark"
                  href={`/problemes?theme=${encodeURIComponent(problem.theme)}`}
                >
                  Tous les problèmes du thème <Icon name="arrowRight" />
                </Link>
              </div>
              <div className="practice-grid">
                {related.map((item, index) => (
                  <PracticeProblemCard key={item.id} problem={item} index={index} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </section>
    </>
  );
}

export default async function ProblemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const problem = getPracticeProblem(id);
  if (!problem) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Problèmes", path: "/problemes" },
            { name: problem.title, path: `/problemes/${problem.id}` },
          ]),
          learningResourceJsonLd({
            name: problem.title,
            description: toPlainText(problem.teaser, 300),
            path: `/problemes/${problem.id}`,
            resourceType: "Problème corrigé",
            subject: problem.subject,
            level: problem.levels.join(", "),
          }),
        ]}
      />
      <ProblemDetail problem={problem} />
    </>
  );
}
