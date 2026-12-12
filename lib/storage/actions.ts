"use server";

import { getSessionUser } from "@/lib/auth/session";
import { getFilesBucket } from "@/lib/db";
import { getFilesPublicUrl } from "@/lib/site-url";

export type UploadResult =
  | { ok: true; url: string }
  | { ok: false; error: "auth" | "config" | "validation" | "database"; message: string };

export async function uploadFile(formData: FormData): Promise<UploadResult> {
  const bucket = String(formData.get("bucket") ?? "");
  const file = formData.get("file");

  if (bucket !== "covers" && bucket !== "papers") {
    return { ok: false, error: "validation", message: "Bucket invalide." };
  }
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: "validation", message: "Fichier manquant." };
  }
  if (file.size > 10 * 1024 * 1024) {
    return { ok: false, error: "validation", message: "Fichier trop volumineux (max 10 Mo)." };
  }

  const user = await getSessionUser();
  if (!user) return { ok: false, error: "auth", message: "Non authentifié." };
  if (!user.isAdmin) return { ok: false, error: "auth", message: "Accès refusé." };

  let files;
  try {
    files = await getFilesBucket();
  } catch {
    files = null;
  }
  if (!files) {
    return { ok: false, error: "config", message: "Le stockage R2 n’est pas configuré." };
  }

  const ext = (file.name.split(".").pop() ?? "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext || "bin"}`;
  const key = `${bucket}/${safeName}`;

  try {
    await files.put(key, await file.arrayBuffer(), {
      httpMetadata: {
        contentType: file.type || "application/octet-stream",
      },
    });
  } catch (error) {
    console.error("[storage] upload:", error);
    return {
      ok: false,
      error: "database",
      message: error instanceof Error ? error.message : "Échec de l’upload.",
    };
  }

  return { ok: true, url: `${getFilesPublicUrl()}/${key}` };
}
