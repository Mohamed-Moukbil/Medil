"use server";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { user } from "@/db/schema";
import { getAuth } from "@/lib/auth";
import { getSessionUser } from "@/lib/auth/session";
import { requireDb } from "@/lib/db";
import { getSiteUrl } from "@/lib/site-url";

const profileSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis.").max(120),
  grade: z.string().trim().max(80).optional().or(z.literal("")),
  avatarUrl: z.string().trim().max(2_000_000).optional().or(z.literal("")),
});

export type ProfileUpdateResult =
  | { ok: true }
  | { ok: false; error: "auth" | "config" | "validation" | "database"; message: string };

export async function updateProfile(input: unknown): Promise<ProfileUpdateResult> {
  const current = await getSessionUser();
  if (!current) return { ok: false, error: "auth", message: "Non authentifié." };

  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: "validation", message: issue?.message ?? "Données invalides." };
  }

  let db;
  try {
    db = await requireDb();
  } catch {
    return { ok: false, error: "config", message: "Base D1 non configurée." };
  }

  const { name, grade, avatarUrl } = parsed.data;
  const normalizedAvatar = avatarUrl?.trim() ? avatarUrl.trim() : null;

  try {
    await db
      .update(user)
      .set({
        name,
        grade: grade?.trim() || null,
        avatarUrl: normalizedAvatar,
        image: normalizedAvatar,
        updatedAt: new Date(),
      })
      .where(eq(user.id, current.id));
  } catch (error) {
    console.error("[profile] update profile:", error);
    return {
      ok: false,
      error: "database",
      message: error instanceof Error ? error.message : "Impossible de mettre à jour le profil.",
    };
  }

  try {
    revalidatePath("/profil");
  } catch {}
  return { ok: true };
}

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Mot de passe actuel requis."),
    newPassword: z.string().min(8, "8 caractères minimum.").max(128),
    confirmPassword: z.string().min(1, "Confirmation requise."),
  })
  .refine((value) => value.newPassword === value.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  });

export type PasswordUpdateResult =
  | { ok: true }
  | { ok: false; error: "auth" | "config" | "validation" | "database"; message: string };

export async function changePassword(input: unknown): Promise<PasswordUpdateResult> {
  const current = await getSessionUser();
  if (!current) return { ok: false, error: "auth", message: "Non authentifié." };

  const parsed = passwordSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: "validation", message: issue?.message ?? "Données invalides." };
  }

  try {
    const auth = await getAuth();
    await auth.api.changePassword({
      headers: await headers(),
      body: {
        currentPassword: parsed.data.currentPassword,
        newPassword: parsed.data.newPassword,
        revokeOtherSessions: true,
      },
    });
  } catch (error) {
    console.error("[profile] change password:", error);
    const message = error instanceof Error ? error.message : "";
    if (/invalid password|incorrect password/i.test(message)) {
      return { ok: false, error: "auth", message: "Mot de passe actuel incorrect." };
    }
    return {
      ok: false,
      error: "database",
      message: /fresh/i.test(message)
        ? "Reconnecte-toi avant de changer ton mot de passe."
        : message || "Impossible de changer le mot de passe.",
    };
  }

  try {
    revalidatePath("/profil");
  } catch {}
  return { ok: true };
}

const emailSchema = z.object({
  newEmail: z.string().trim().email("Adresse e-mail invalide."),
});

export type EmailUpdateResult =
  | { ok: true }
  | { ok: false; error: "auth" | "config" | "validation" | "database"; message: string };

export async function changeEmail(input: unknown): Promise<EmailUpdateResult> {
  const current = await getSessionUser();
  if (!current) return { ok: false, error: "auth", message: "Non authentifié." };

  const parsed = emailSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: "validation", message: issue?.message ?? "Données invalides." };
  }

  try {
    const auth = await getAuth();
    await auth.api.changeEmail({
      headers: await headers(),
      body: {
        newEmail: parsed.data.newEmail,
        callbackURL: `${getSiteUrl()}/profil`,
      },
    });
  } catch (error) {
    console.error("[profile] change email:", error);
    const message = error instanceof Error ? error.message : "";
    return {
      ok: false,
      error: "database",
      message: /same/i.test(message)
        ? "Cette adresse est déjà celle de ton compte."
        : message || "Impossible de changer l’adresse e-mail.",
    };
  }

  try {
    revalidatePath("/profil");
  } catch {}
  return { ok: true };
}
