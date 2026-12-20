import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { ProblemCard } from "@/components/content/problem-card";
import { JsonLd } from "@/components/seo/json-ld";
import {
  formatProblemDuration,
  problemFilterHref,
} from "@/lib/content/problem-filter-state";
import {
  TROESCH_PROBLEMS,
  TROESCH_SOURCE_PAGE_URL,
  formatProblemSize,
  getTroeschProblem,
} from "@/lib/content/troesch-problems";
import { breadcrumbJsonLd, buildMetadata, learningResourceJsonLd } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const problem = getTroeschProblem(id);
  if (!problem) return {};

  return buildMetadata({
    title: `${problem.title} — Problème ${problem.number} corrigé (${problem.theme})`,
    description: `Problème ${problem.number} d’Alain Troesch (${problem.theme}) : ${formatProblemDuration(problem.duration)}, difficulté ${problem.difficulty}, énoncé et corrigé en PDF (${problem.pages} pages).`,
    path: `/problemes/${problem.id}`,
    type: "article",
  });
}

const IGNORED_SOURCES = new Set(["?", "–", "-", "Je ne sais plus"]);

export default async function ProblemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const problem = getTroeschProblem(id);
  if (!problem) notFound();

  const source = problem.source?.trim();
  const reference = source && !IGNORED_SOURCES.has(source) ? source : null;
  const related = TROESCH_PROBLEMS.filter(
    (item) => item.theme === problem.theme && item.id !== problem.id,
  ).slice(0, 4);
  const themeHref = problemFilterHref({
    themes: [problem.theme],
    durations: [],
    difficulties: [],
  });
  const number = String(problem.number).padStart(2, "0");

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
            description: `Problème ${problem.number} de mathématiques (${problem.theme}), avec énoncé et corrigé en PDF.`,
            path: `/problemes/${problem.id}`,
            resourceType: "Problème corrigé",
            subject: "Mathématiques",
            level: "MPSI / MP2I",
          }),
        ]}
      />

      <section className="page-hero page-hero--problem-detail">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <Link className="back-link" href="/problemes">
              <Icon name="arrowLeft" /> Tous les problèmes
            </Link>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Problème {number} · {problem.theme}
            </p>
            <h1>{problem.title}</h1>
            <p className="page-hero-description">
              Énoncé et corrigé au format PDF, publiés par Alain Troesch.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="clock" /> {formatProblemDuration(problem.duration)}
              </span>
              <span className="hero-meta-pill">
                <Icon name="target" /> Difficulté {problem.difficulty}
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> {problem.pages} pages ·{" "}
                {formatProblemSize(problem.bytes)}
              </span>
              {problem.hasCorrection ? (
                <span className="hero-meta-pill">
                  <Icon name="checkCircle" /> Corrigé inclus
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section problem-detail-section">
        <div className="container">
          <div className="problem-detail-layout">
            <div className="problem-detail-main">
              <div className="problem-pdf-card">
                <div className="problem-pdf-head">
                  <div>
                    <p className="eyebrow">
                      <span className="eyebrow-dot" /> Énoncé &amp; corrigé
                    </p>
                    <h2>{problem.title}</h2>
                    <p>
                      PDF d’origine · {problem.pages} pages ·{" "}
                      {formatProblemSize(problem.bytes)}
                    </p>
                  </div>
                  <div className="paper-pdf-actions">
                    <a
                      className="btn btn--dark"
                      href={problem.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon name="file" /> Ouvrir le PDF
                    </a>
                    <a
                      className="btn btn--outline"
                      href={TROESCH_SOURCE_PAGE_URL}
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
                    Le fichier publié par Alain Troesch contient l’énoncé de ce problème
                    et son corrigé sur {problem.pages} pages. Ouvre-le dans un nouvel
                    onglet pour le lire ou l’enregistrer.
                  </p>
                  <a
                    className="problem-pdf-url"
                    href={problem.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {problem.pdfUrl}
                  </a>
                </div>
              </div>
            </div>

            <aside className="problem-detail-aside" aria-label="Fiche du problème">
              <div className="problem-fact-card">
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> Repères
                </p>
                <h2>Fiche du problème</h2>

                <dl className="problem-facts">
                  <div>
                    <dt>Numéro</dt>
                    <dd>Problème {number}</dd>
                  </div>
                  <div>
                    <dt>Thème</dt>
                    <dd>{problem.theme}</dd>
                  </div>
                  <div>
                    <dt>Durée</dt>
                    <dd>{formatProblemDuration(problem.duration)}</dd>
                  </div>
                  <div>
                    <dt>Difficulté</dt>
                    <dd>{problem.difficulty}</dd>
                  </div>
                  <div>
                    <dt>Pages</dt>
                    <dd>{problem.pages}</dd>
                  </div>
                  <div>
                    <dt>Taille du PDF</dt>
                    <dd>{formatProblemSize(problem.bytes)}</dd>
                  </div>
                  {reference ? (
                    <div className="problem-facts-wide">
                      <dt>Référence indiquée par l’auteur</dt>
                      <dd>{reference}</dd>
                    </div>
                  ) : null}
                </dl>

                <Link className="btn btn--outline btn--full" href={themeHref}>
                  Voir ce thème <Icon name="arrowRight" />
                </Link>
              </div>
            </aside>
          </div>

          {related.length > 0 ? (
            <section className="problem-related" aria-labelledby="problem-related-title">
              <div className="problem-related-head">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" /> Même thème
                  </p>
                  <h2 id="problem-related-title">Dans « {problem.theme} »</h2>
                </div>
                <Link className="text-link text-link--dark" href={themeHref}>
                  Tous les problèmes du thème <Icon name="arrowRight" />
                </Link>
              </div>
              <div className="problem-grid">
                {related.map((item) => (
                  <ProblemCard key={item.id} problem={item} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </section>
    </>
  );
}
