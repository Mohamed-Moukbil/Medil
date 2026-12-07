import type { Metadata, Viewport } from "next";
import { Suspense, type ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AuthModalProvider } from "@/components/auth/auth-modal-provider";
import { TopLoader } from "@/components/top-loader";
import { JsonLd } from "@/components/seo/json-ld";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_TITLE, siteJsonLd } from "@/lib/seo";
import { getSiteUrl } from "@/lib/supabase/config";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_TITLE,
    template: "%s · MEDIL",
  },
  description: SITE_DESCRIPTION,
  applicationName: "MEDIL",
  authors: [{ name: "MEDIL" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "MEDIL",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: siteUrl,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0e0c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link
          rel="preload"
          href="/assets/fonts/dm-serif-italic-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/assets/katex/katex.min.css" />
      </head>
      <body>
        <JsonLd data={siteJsonLd()} />
        <a className="skip-link" href="#app">
          Aller au contenu
        </a>
        <Suspense fallback={null}>
          <TopLoader />
        </Suspense>
        <AuthModalProvider>
          <SiteHeader />
          <main id="app" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </AuthModalProvider>
      </body>
    </html>
  );
}
