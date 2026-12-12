import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { NewThreadForm } from "@/components/forum/new-thread-form";
import { getSessionUser } from "@/lib/auth/session";
import { buildMetadata } from "@/lib/seo";

// Session-dependent page: never prerender statically (see /profil).
export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Nouvelle discussion",
  description: "Pose ta question à la communauté MEDIL.",
  path: "/forum/nouveau",
  noindex: true,
});

export default async function NewThreadPage() {
  const user = await getSessionUser();
  if (!user) redirect("/connexion?next=/forum/nouveau");

  return (
    <section className="section">
      <div className="container">
        <NewThreadForm />
      </div>
    </section>
  );
}
