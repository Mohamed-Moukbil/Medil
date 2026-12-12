import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Inscription",
  description: "Crée ton compte MEDIL et rejoins la communauté des prépas scientifiques.",
  path: "/inscription",
  noindex: true,
});

export default function InscriptionPage() {
  return (
    <section className="section auth-page">
      <div className="container auth-page-container">
        <AuthForm mode="signup" />
      </div>
    </section>
  );
}
