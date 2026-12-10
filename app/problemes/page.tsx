import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Problèmes de prépa : maths, physique et informatique",
  description:
    "Des problèmes longs et transversaux pour apprendre à enchaîner les questions, comme en concours. La bibliothèque Medil de problèmes arrive bientôt.",
  path: "/problemes",
});

export default function ProblemesPage() {
  return (
    <>
      <section className="page-hero page-hero--courses">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Problèmes · Sup
            </p>
            <h1>
              Les problèmes
              <br />
              <span className="serif-italic">qui vont au bout.</span>
            </h1>
            <p className="page-hero-description">
              Des problèmes longs et transversaux, pour apprendre à enchaîner les questions et à
              tenir la distance, comme le jour du concours.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="clock" /> Bientôt
              </span>
              <span className="hero-meta-pill">
                <Icon name="layers" /> MPSI · MP2I · PCSI
              </span>
              <span className="hero-meta-pill">
                <Icon name="checkCircle" /> Corrigés détaillés
              </span>
            </div>
            <div className="page-hero-deco page-hero-deco--book" aria-hidden="true">
              ∃
            </div>
          </div>
        </div>
      </section>

      <section className="section exercises-library">
        <div className="container">
          <div className="empty-state">
            <span className="empty-icon">
              <Icon name="clock" />
            </span>
            <h3>Les problèmes arrivent bientôt.</h3>
            <p>
              Les problèmes Medil sont en cours de rédaction : énoncés progressifs, questions
              guidées et corrigés détaillés. En attendant, les annales de concours sont déjà en
              ligne.
            </p>
            <Link className="btn btn--dark" href="/concours">
              Explorer les annales <Icon name="arrowRight" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
