import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Connexion",
  description: "Connecte-toi à ton compte MEDIL pour retrouver tes cours, tes exercices et tes discussions.",
  path: "/connexion",
  noindex: true,
});

export default function ConnexionPage() {
  return (
    <section className="section auth-page">
      <div className="container auth-page-container">
        <AuthForm mode="login" />
      </div>
    </section>
  );
}
