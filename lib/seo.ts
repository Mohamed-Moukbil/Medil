import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/supabase/config";

export const SITE_NAME = "MEDIL";
export const SITE_URL = getSiteUrl();
export const SITE_TITLE = "MEDIL — La prépa, sans angles morts";
export const SITE_DESCRIPTION =
  "MEDIL, la plateforme de ressources pour les prépas MPSI, MP2I, PCSI, MP, MPI, PC et PSI, classes étoile incluses : cours en LaTeX, exercices durs corrigés, banque de concours de CCINP à X/ENS et forum d’entraide.";

export const OG_IMAGE = {
  url: `${SITE_URL}/brand/og-medil.png`,
  width: 1200,
  height: 630,
  alt: "MEDIL — La prépa, sans angles morts",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

/** Nettoie un texte riche et le tronque pour une meta description. */
export function toPlainText(value: string | null | undefined, maxLength = 160) {
  if (!value) return "";
  const text = value
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Les vues filtrées ou paginées ne doivent pas être indexées. */
  noindex?: boolean;
  /** Pour la page d’accueil : ne pas ajouter « · MEDIL » au titre. */
  titleAbsolute?: boolean;
  type?: "website" | "article";
};

export function buildMetadata({
  title,
  description,
  path,
  noindex = false,
  titleAbsolute = false,
  type = "website",
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogTitle = titleAbsolute || title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;

  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    ...(noindex
      ? { robots: { index: false, follow: true } }
      : { alternates: { canonical: url } }),
    openGraph: {
      type,
      locale: "fr_FR",
      siteName: SITE_NAME,
      url,
      title: ogTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/medil-avatar-512.png`,
        description: SITE_DESCRIPTION,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "fr-FR",
        publisher: { "@id": `${SITE_URL}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/recherche?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function collectionPageJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "fr-FR",
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type EducationalOrganizationInput = {
  name: string;
  description: string;
  path: string;
  city?: string;
};

export function educationalOrganizationJsonLd({
  name,
  description,
  path,
  city,
}: EducationalOrganizationInput) {
  return {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name,
    description,
    url: absoluteUrl(path),
    ...(city ? { address: { "@type": "PostalAddress", addressLocality: city, addressCountry: "FR" } } : {}),
    isPartOf: { "@id": `${SITE_URL}/#organization` },
  };
}

type LearningResourceInput = {
  name: string;
  description: string;
  path: string;
  resourceType: string;
  subject?: string;
  level?: string | null;
  datePublished?: string | null;
};

export function learningResourceJsonLd({
  name,
  description,
  path,
  resourceType,
  subject,
  level,
  datePublished,
}: LearningResourceInput) {
  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name,
    description,
    url: absoluteUrl(path),
    learningResourceType: resourceType,
    inLanguage: "fr-FR",
    isAccessibleForFree: true,
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(subject ? { about: { "@type": "Thing", name: subject } } : {}),
    ...(level ? { educationalLevel: level } : {}),
    ...(datePublished ? { datePublished } : {}),
  };
}

type DiscussionInput = {
  name: string;
  description: string;
  path: string;
  datePublished: string;
  authorName: string;
  replyCount: number;
};

export function discussionJsonLd({
  name,
  description,
  path,
  datePublished,
  authorName,
  replyCount,
}: DiscussionInput) {
  return {
    "@context": "https://schema.org",
    "@type": "DiscussionForumPosting",
    headline: name,
    text: description,
    url: absoluteUrl(path),
    datePublished,
    inLanguage: "fr-FR",
    author: { "@type": "Person", name: authorName },
    interactionStatistic: {
      "@type": "InteractionCounter",
      interactionType: "https://schema.org/CommentAction",
      userInteractionCount: replyCount,
    },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}
