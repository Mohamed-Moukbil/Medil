import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { TERMS_CONTACT, TERMS_DESCRIPTION, TERMS_LAST_UPDATED, TERMS_SECTIONS, TERMS_TITLE } from "@/lib/legal/terms";

export const metadata: Metadata = buildMetadata({
  title: TERMS_TITLE,
  description: TERMS_DESCRIPTION,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: TERMS_TITLE, path: "/terms" },
        ])}
      />

      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Mentions
            </p>
            <h1>{TERMS_TITLE}</h1>
            <p className="page-hero-description">{TERMS_DESCRIPTION}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="legal-content">
            <p className="legal-updated">Dernière mise à jour : {TERMS_LAST_UPDATED}</p>

            {TERMS_SECTIONS.map((section) => (
              <div className="legal-section" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {section.list ? (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            <div className="legal-section legal-section--contact">
              <h2>Contact</h2>
              <p>
                Pour toute question relative aux présentes conditions ou à l’exercice de vos droits, écrivez à{" "}
                <a href={`mailto:${TERMS_CONTACT.email}`}>{TERMS_CONTACT.email}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
