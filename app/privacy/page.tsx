import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PRIVACY_CONTACT, PRIVACY_DESCRIPTION, PRIVACY_LAST_UPDATED, PRIVACY_SECTIONS, PRIVACY_TITLE } from "@/lib/legal/privacy";

export const metadata: Metadata = buildMetadata({
  title: PRIVACY_TITLE,
  description: PRIVACY_DESCRIPTION,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Accueil", path: "/" },
          { name: PRIVACY_TITLE, path: "/privacy" },
        ])}
      />

      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner reveal">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" />
              Confidentialité
            </p>
            <h1>{PRIVACY_TITLE}</h1>
            <p className="page-hero-description">{PRIVACY_DESCRIPTION}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="legal-content">
            <p className="legal-updated">Dernière mise à jour : {PRIVACY_LAST_UPDATED}</p>

            {PRIVACY_SECTIONS.map((section) => (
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
                Pour toute question relative à la présente politique ou au traitement de vos données, écrivez à{" "}
                <a href={`mailto:${PRIVACY_CONTACT.email}`}>{PRIVACY_CONTACT.email}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
