import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth/auth-form";
import { safeNextPath } from "@/lib/auth/next";
import { getSessionUser } from "@/lib/auth/session";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Connexion",
  description: "Connecte-toi à ton compte MEDIL pour retrouver tes cours, tes exercices et tes discussions.",
  path: "/connexion",
  noindex: true,
});

// Session-aware: a logged-in user who lands here (for example through a stale
// redirect from an auth-gated page) is sent straight back to their space.
export const dynamic = "force-dynamic";

export default async function ConnexionPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const user = await getSessionUser();
  if (user) {
    const params = await searchParams;
    redirect(safeNextPath(params.next));
  }

  return (
    <section className="section">
      <div className="container">
        <AuthForm mode="login" />
      </div>
    </section>
  );
}
