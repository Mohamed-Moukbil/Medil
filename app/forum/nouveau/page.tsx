import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { NewThreadForm } from "@/components/forum/new-thread-form";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Nouvelle discussion",
  description: "Pose ta question à la communauté MEDIL.",
  path: "/forum/nouveau",
  noindex: true,
});

export default async function NewThreadPage() {
  if (!isSupabaseConfigured()) {
    return (
      <section className="section">
        <div className="container">
          <h1>Nouvelle discussion</h1>
          <p style={{ color: "var(--ink-muted)", marginTop: 12 }}>Connecte Supabase pour publier.</p>
        </div>
      </section>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/connexion?next=/forum/nouveau");

  return (
    <section className="section">
      <div className="container">
        <NewThreadForm />
      </div>
    </section>
  );
}
