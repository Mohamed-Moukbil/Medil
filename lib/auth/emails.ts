import "server-only";

import { getEnvVar } from "@/lib/env";

/**
 * Transactional email templates ported from `supabase/templates/*.html`.
 *
 * The layout (cream background, dark header, lime CTA) is kept identical to
 * the Supabase templates; only the URL and copy are filled in at runtime.
 */

type EmailKind = "verification" | "reset" | "change-email";

const COPY: Record<
  EmailKind,
  { title: string; subject: string; intro: (email: string) => string; button: string; note: string }
> = {
  verification: {
    title: "Confirme ton compte",
    subject: "Confirme ton compte MEDIL",
    intro: (email) =>
      `Bienvenue sur MEDIL. Pour activer ton compte (<strong>${escapeHtml(email)}</strong>), confirme ton adresse e-mail en cliquant sur le bouton ci-dessous.`,
    button: "Confirmer mon e-mail",
    note: "Si tu n’as pas créé de compte MEDIL, ignore cet e-mail.",
  },
  reset: {
    title: "Mot de passe oublié ?",
    subject: "Réinitialise ton mot de passe MEDIL",
    intro: (email) =>
      `Tu as demandé la réinitialisation du mot de passe pour <strong>${escapeHtml(email)}</strong>. Clique sur le bouton ci-dessous pour choisir un nouveau mot de passe.`,
    button: "Réinitialiser mon mot de passe",
    note: "Si tu n’as pas fait cette demande, ignore cet e-mail : ton mot de passe reste inchangé.",
  },
  "change-email": {
    title: "Confirme le changement d’e-mail",
    subject: "Confirme ton nouvel e-mail MEDIL",
    intro: (email) =>
      `Tu as demandé à changer l’adresse e-mail de ton compte MEDIL. Clique sur le bouton ci-dessous pour confirmer <strong>${escapeHtml(email)}</strong> comme nouvel e-mail.`,
    button: "Confirmer mon nouvel e-mail",
    note: "Si tu n’as pas fait cette demande, ignore cet e-mail : ton adresse reste inchangée.",
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://medil.io").replace(/\/$/, "");
}

function renderEmail(kind: EmailKind, to: string, url: string): string {
  const copy = COPY[kind];
  const site = siteUrl();
  const safeUrl = escapeHtml(url);

  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${copy.subject}</title>
  </head>
  <body style="margin:0;padding:0;background:#f5f0e4;font-family:Manrope,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#0b0e0c;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e3ddcf;">
            <tr>
              <td style="padding:28px 32px;background:#0b0e0c;color:#ffffff;">
                <p style="margin:0;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:rgba(204,248,98,.8);font-weight:700;">MEDIL</p>
                <h1 style="margin:8px 0 0;font-size:24px;line-height:1.2;font-weight:800;">${copy.title}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">${copy.intro(to)}</p>
                <p style="margin:0 0 24px;">
                  <a href="${safeUrl}" style="display:inline-block;padding:13px 22px;background:#c8f060;color:#0b0e0c;font-weight:700;text-decoration:none;border-radius:12px;">${copy.button}</a>
                </p>
                <p style="margin:0 0 8px;font-size:12px;line-height:1.6;color:#6b7066;">Si le bouton ne fonctionne pas, copie-colle ce lien dans ton navigateur :</p>
                <p style="margin:0 0 24px;font-size:12px;line-height:1.6;word-break:break-all;"><a href="${safeUrl}" style="color:#0b0e0c;">${safeUrl}</a></p>
                <p style="margin:0;font-size:12px;line-height:1.6;color:#6b7066;">${copy.note}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px;background:#f5f0e4;font-size:11px;color:#6b7066;">
                MEDIL — la prépa, sans angles morts. <a href="${escapeHtml(site)}" style="color:#0b0e0c;">${escapeHtml(site)}</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendEmail(to: string, subject: string, html: string): Promise<void> {
  const apiKey = await getEnvVar("RESEND_API_KEY");
  if (!apiKey) {
    console.warn(`[medil] RESEND_API_KEY absent — e-mail « ${subject} » non envoyé à ${to}.`);
    return;
  }

  const from = (await getEnvVar("RESEND_FROM_EMAIL")) ?? "MEDIL <noreply@medil.io>";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, html }),
  });

  if (!response.ok) {
    const body = await response.text();
    console.error("[medil] Resend:", response.status, body);
    throw new Error("L’envoi de l’e-mail a échoué.");
  }
}

export async function sendVerificationEmail(email: string, url: string): Promise<void> {
  await sendEmail(email, COPY.verification.subject, renderEmail("verification", email, url));
}

export async function sendPasswordResetEmail(email: string, url: string): Promise<void> {
  await sendEmail(email, COPY.reset.subject, renderEmail("reset", email, url));
}

export async function sendChangeEmailConfirmation(
  email: string,
  newEmail: string,
  url: string,
): Promise<void> {
  await sendEmail(
    email,
    COPY["change-email"].subject,
    renderEmail("change-email", newEmail, url),
  );
}
