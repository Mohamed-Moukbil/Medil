import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ProblemFiltersBar } from "@/components/content/problem-filters";
import { ProblemLibrary } from "@/components/content/problem-library";
import {
  PROBLEM_THEMES,
  countActiveProblemFilters,
  parseProblemFilters,
} from "@/lib/content/problem-filter-state";
import {
  TROESCH_OMITTED_PROBLEMS,
  TROESCH_PROBLEM_COUNT,
  TROESCH_SOURCE_PAGE_URL,
  getFilteredProblems,
  getProblemFilterItems,
  groupProblemsByTheme,
} from "@/lib/content/troesch-problems";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const filters = parseProblemFilters(params);

  return buildMetadata({
    title: "Problèmes de maths MPSI / MP2I : 91 problèmes corrigés d’Alain Troesch",
    description:
      "Les 91 problèmes de mathématiques d’Alain Troesch (MPSI / MP2I), avec énoncé et corrigé en PDF, classés par thème, durée et difficulté.",
    path: "/problemes",
    noindex: countActiveProblemFilters(filters) > 0,
  });
}

export default async function ProblemesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters = parseProblemFilters(params);
  const items = getProblemFilterItems();
  const filteredProblems = getFilteredProblems(filters);
  const groups = groupProblemsByTheme(filteredProblems);
  const omitted = TROESCH_OMITTED_PROBLEMS.map((problem) => `n° ${problem.number}`).join(
    " et ",
  );

  return (
    <>
      <section className="page-hero page-hero--problems">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Problèmes · Alain Troesch · MPSI / MP2I
            </p>
            <h1>
              Les problèmes
              <br />
              <span className="serif-italic">qui vont au bout.</span>
            </h1>
            <p className="page-hero-description">
              Une sélection de {TROESCH_PROBLEM_COUNT} problèmes de mathématiques publiés
              par Alain Troesch, professeur en MPSI / MP2I à Louis-Le-Grand. Chaque PDF
              réunit l’énoncé et son corrigé. Filtre par thème, durée ou difficulté pour
              choisir le problème du jour.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="layers" /> {TROESCH_PROBLEM_COUNT} problèmes
              </span>
              <span className="hero-meta-pill">
                <Icon name="book" /> {PROBLEM_THEMES.length} thèmes
              </span>
              <span className="hero-meta-pill">
                <Icon name="checkCircle" /> Corrigés inclus
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> PDF vérifiés
              </span>
            </div>
            <div className="page-hero-deco page-hero-deco--sigma" aria-hidden="true">
              ∃
            </div>
            <div className="page-hero-deco page-hero-deco--stars" aria-hidden="true">
              ★<br />★<br />★
            </div>
          </div>
        </div>
      </section>

      <section className="section problems-library" id="problemes">
        <div className="container">
          <div className="problems-note reveal">
            <span className="problems-note-icon" aria-hidden="true">
              <Icon name="book" />
            </span>
            <div className="problems-note-copy">
              <strong>Une sélection puisée dans le sommaire d’Alain Troesch.</strong>
              <span>
                Les {TROESCH_PROBLEM_COUNT} fiches correspondent aux PDF réellement
                accessibles de sa page « Sélection de problèmes ». Deux entrées du
                sommaire ({omitted}) renvoient vers des PDF introuvables et ne sont pas
                proposées ; un lien en double n’est compté qu’une fois.
              </span>
            </div>
            <a
              className="problems-note-link"
              href={TROESCH_SOURCE_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Page source <Icon name="arrowUpRight" />
            </a>
          </div>

          <ProblemFiltersBar
            filters={filters}
            items={items}
            problemCount={filteredProblems.length}
          />

          {groups.length === 0 ? (
            <div className="empty-state problems-empty">
              <span className="empty-icon">
                <Icon name="search" />
              </span>
              <h3>Aucun problème ne correspond.</h3>
              <p>
                Essaie un autre thème, une autre durée ou une autre difficulté — ou efface
                les filtres pour revoir toute la sélection.
              </p>
              <Link className="btn btn--dark" href="/problemes">
                Réinitialiser les filtres <Icon name="arrowRight" />
              </Link>
            </div>
          ) : (
            <ProblemLibrary groups={groups} />
          )}

          <div className="resources-footer problems-footer reveal">
            <div className="resources-footer-icon" aria-hidden="true">
              <Icon name="file" />
            </div>
            <div className="resources-footer-copy">
              <h3>Passer aux annales de concours ?</h3>
              <p>
                Les sujets officiels des concours X/ENS, Mines-Ponts, Centrale, CCINP et e3a
                complètent la sélection pour s’entraîner en conditions réelles.
              </p>
            </div>
            <div className="resources-footer-actions">
              <Link className="btn btn--dark" href="/concours">
                Banque de concours <Icon name="file" />
              </Link>
              <Link className="btn btn--outline" href="/exercices">
                Les exercices <Icon name="target" />
              </Link>
            </div>
          </div>

          <p className="resources-disclaimer problems-disclaimer">
            <Icon name="link" />
            Les PDF sont hébergés par Alain Troesch sur alain.troesch.free.fr. Les droits
            restent ceux de leur auteur ; chaque fiche renvoie vers le fichier d’origine.
          </p>
        </div>
      </section>
    </>
  );
}
