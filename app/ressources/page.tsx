import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Ressources de prépa : fiches, méthodes et outils",
  description:
    "Fiches de méthode, formulaires et outils de travail pour les prépas scientifiques. La bibliothèque de ressources Medil arrive bientôt.",
  path: "/ressources",
});

export default function RessourcesPage() {
  return (
    <>
      <section className="page-hero page-hero--courses">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Ressources · Sup
            </p>
            <h1>
              Tout ce qu’il faut
              <br />
              <span className="serif-italic">sous la main.</span>
            </h1>
            <p className="page-hero-description">
              Fiches de méthode, formulaires, réflexes de khôlle et outils de travail : les
              ressources qui font gagner du temps pendant les deux ans.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="clock" /> Bientôt
              </span>
              <span className="hero-meta-pill">
                <Icon name="lightbulb" /> Fiches de méthode
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> Formulaires
              </span>
            </div>
            <div className="page-hero-deco page-hero-deco--atom" aria-hidden="true">
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="section exercises-library">
        <div className="container">
          <div className="empty-state">
            <span className="empty-icon">
              <Icon name="sparkles" />
            </span>
            <h3>Les ressources arrivent bientôt.</h3>
            <p>
              Fiches de méthode, formulaires et outils de révision sont en préparation. En
              attendant, les cours complets et les fiches d’exercices sont disponibles.
            </p>
            <Link className="btn btn--dark" href="/cours">
              Voir les cours <Icon name="arrowRight" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
