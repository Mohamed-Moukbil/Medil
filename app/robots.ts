import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/supabase/config";

/**
 * robots.txt généré par l’application. Cloudflare ajoute ensuite son bloc
 * « Managed content » (signaux IA) à la suite de ce fichier.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/profil", "/connexion", "/inscription", "/auth/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
