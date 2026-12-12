import type { Metadata } from "next";

import { ResetPasswordForm } from "@/components/auth/password-reset";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Réinitialiser le mot de passe",
  description: "Choisissez un nouveau mot de passe pour votre compte MEDIL.",
  path: "/reinitialiser-mot-de-passe",
  noindex: true,
});

export default function ResetPasswordPage() {
  return (
    <section className="section">
      <div className="container">
        <ResetPasswordForm />
      </div>
    </section>
  );
}
