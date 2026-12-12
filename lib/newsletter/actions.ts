"use server";

import { z } from "zod";

import { newsletterSubscribers } from "@/db/schema";
import { requireDb } from "@/lib/db";

import type { NewsletterState } from "@/lib/newsletter/state";

const emailSchema = z.email();

export async function subscribeToNewsletter(
  _previous: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();

  const parsed = emailSchema.safeParse(email);
  if (!parsed.success) {
    return { status: "error", message: "Adresse e-mail invalide." };
  }

  let db;
  try {
    db = await requireDb();
  } catch {
    return {
      status: "error",
      message: "La newsletter sera disponible dès que la base sera connectée.",
    };
  }

  try {
    await db
      .insert(newsletterSubscribers)
      .values({ email, status: "pending", source: "footer" })
      .onConflictDoUpdate({
        target: newsletterSubscribers.email,
        set: { status: "pending", source: "footer" },
      });
  } catch (error) {
    console.error("[medil] newsletter:", error);
    return {
      status: "error",
      message: "Impossible de t’inscrire pour le moment. Réessaie plus tard.",
    };
  }

  return {
    status: "success",
    message: "C’est noté. Un déclic par semaine, zéro spam.",
  };
}
