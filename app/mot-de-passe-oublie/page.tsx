import type { Metadata } from "next";

import { ForgotPasswordForm } from "@/components/auth/password-reset";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mot de passe oublié",
  description: "Recevez un lien pour réinitialiser votre mot de passe MEDIL.",
  path: "/mot-de-passe-oublie",
  noindex: true,
});

export default function ForgotPasswordPage() {
  return (
    <section className="section">
      <div className="container">
        <ForgotPasswordForm />
      </div>
    </section>
  );
}
