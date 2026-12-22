import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth/auth-form";
import { safeNextPath } from "@/lib/auth/next";
import { getSessionUser } from "@/lib/auth/session";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Inscription",
  description: "Crée ton compte MEDIL et rejoins la communauté des prépas scientifiques.",
  path: "/inscription",
  noindex: true,
});

// Session-aware: an already logged-in user belongs in their profile, not on
// the signup screen.
export const dynamic = "force-dynamic";

export default async function InscriptionPage({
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
        <AuthForm mode="signup" />
      </div>
    </section>
  );
}
