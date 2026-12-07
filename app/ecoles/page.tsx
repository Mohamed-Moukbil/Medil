import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/seo/json-ld";
import { CONCOURS_PAGES } from "@/lib/content/concours-pages";
import { ECOLE_PAGES } from "@/lib/content/ecoles";
import { breadcrumbJsonLd, buildMetadata, collectionPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Écoles d’ingénieurs : annales et concours d’entrée",
  description:
    "Les grandes écoles d’ingénieurs qui recrutent en prépa scientifique : Polytechnique, CentraleSupélec, Mines Paris, Ponts, Ensimag, ENSEEIHT et leurs concours.",
  path: "/ecoles",
});

export default function EcolesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: "Écoles", path: "/ecoles" },
          ]),
          collectionPageJsonLd({
            name: "Écoles d’ingénieurs : annales et concours d’entrée",
            description:
              "Les grandes écoles d’ingénieurs qui recrutent en prépa scientifique et les concours associés.",
            path: "/ecoles",
          }),
        ]}
      />

      <section className="page-hero page-hero--ecole">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Les écoles
            </p>
            <h1>
              Les écoles,
              <br />
              <span className="serif-italic">et le concours qui y mène.</span>
            </h1>
            <p className="page-hero-description">
              Polytechnique, CentraleSupélec, Mines Paris, Ponts, Ensimag, ENSEEIHT :
              comprends chaque école, son concours et les épreuves à préparer.
            </p>
            <div className="page-hero-meta">
              <span className="hero-meta-pill">
                <Icon name="grid" /> {ECOLE_PAGES.length} écoles
              </span>
              <span className="hero-meta-pill">
                <Icon name="trophy" /> {CONCOURS_PAGES.length} concours
              </span>
              <span className="hero-meta-pill">
                <Icon name="file" /> Sujets et corrigés
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section concours-page-section">
        <div className="container">
          <div className="concours-page-intro">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> Par concours
            </p>
            <h2>Choisir une école, c’est choisir un concours.</h2>
            <p>
              Les écoles d’ingénieurs françaises recrutent majoritairement par concours.
              Chaque banque a ses épreuves, son style et ses coefficients. Commence par
              le concours, puis affine avec l’école qui t’intéresse.
            </p>
          </div>

          <div className="ecoles-groups">
            {CONCOURS_PAGES.map((concours) => {
              const ecoles = concours.ecoles
                .map((slug) => ECOLE_PAGES.find((ecole) => ecole.slug === slug))
                .filter((ecole) => ecole !== undefined);
              if (ecoles.length === 0) return null;

              return (
                <div className="ecoles-group" key={concours.slug}>
                  <div className="ecoles-group-head">
                    <div>
                      <span className="ecoles-group-kicker">Concours</span>
                      <h3>{concours.name}</h3>
                    </div>
                    <Link className="ecoles-group-link" href={`/concours/${concours.slug}`}>
                      Voir les annales <Icon name="arrowUpRight" />
                    </Link>
                  </div>
                  <div className="ecoles-grid">
                    {ecoles.map((ecole) => (
                      <Link className="ecole-card" href={`/ecoles/${ecole.slug}`} key={ecole.slug}>
                        <span className="ecole-card-badge">{ecole.school}</span>
                        <strong>{ecole.name}</strong>
                        <span className="ecole-card-city">
                          <Icon name="home" /> {ecole.city}
                        </span>
                        <span className="ecole-card-link">
                          Découvrir <Icon name="arrowUpRight" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="concours-page-cta">
            <Link className="btn btn--dark" href="/concours">
              <Icon name="file" /> Toute la banque de concours
            </Link>
            <Link className="btn btn--outline" href="/cours">
              <Icon name="book" /> Réviser les cours
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
