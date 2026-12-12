"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { Icon } from "@/components/icons";

function useSearchParam(name: string): string | null {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => new URLSearchParams(window.location.search).get(name),
    () => null,
  );
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setMessage(null);

    try {
      const { error: requestError } = await authClient.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}/reinitialiser-mot-de-passe`,
      });
      if (requestError) throw new Error(requestError.message);
      setMessage(
        "Si un compte existe avec cette adresse, un e-mail de réinitialisation vient de t’être envoyé.",
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "L’envoi a échoué.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="auth-modal" style={{ display: "block", maxWidth: 520 }}>
      <div className="auth-form-side">
        <h3>Mot de passe oublié</h3>
        <p className="auth-form-sub">
          Indique l’adresse de ton compte. Tu recevras un lien valable une heure.
        </p>
        <form onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="reset-email">
            Adresse e-mail
          </label>
          <input
            className="input"
            id="reset-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="toi@exemple.fr"
            autoComplete="email"
            required
          />
          {message ? (
            <p style={{ color: "var(--ink-muted)", fontSize: 13, marginTop: 12 }}>{message}</p>
          ) : null}
          {error ? <p style={{ color: "var(--peach)", fontSize: 13, marginTop: 12 }}>{error}</p> : null}
          <button className="btn btn--lime btn--full btn--lg" type="submit" disabled={pending} style={{ marginTop: 16 }}>
            {pending ? "Envoi…" : "Recevoir le lien"} <Icon name="arrowRight" />
          </button>
        </form>
        <p className="auth-bottom-note">
          <Link href="/connexion">← Retour à la connexion</Link>
        </p>
      </div>
    </div>
  );
}

export function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParam("token");
  const queryError = useSearchParam("error");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (newPassword !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    if (!token) {
      setError("Lien invalide ou expiré. Demande un nouveau lien.");
      return;
    }

    setPending(true);
    try {
      const { error: resetError } = await authClient.resetPassword({ newPassword, token });
      if (resetError) throw new Error(resetError.message);
      router.push("/connexion?reset=1");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "La réinitialisation a échoué.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="auth-modal" style={{ display: "block", maxWidth: 520 }}>
      <div className="auth-form-side">
        <h3>Nouveau mot de passe</h3>
        <p className="auth-form-sub">Choisis un mot de passe d’au moins 8 caractères.</p>
        <form onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="new-password">
            Nouveau mot de passe
          </label>
          <input
            className="input"
            id="new-password"
            type="password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder="8 caractères minimum"
            minLength={8}
            autoComplete="new-password"
            required
          />
          <label className="field-label" htmlFor="confirm-password">
            Confirmation
          </label>
          <input
            className="input"
            id="confirm-password"
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Répète le mot de passe"
            minLength={8}
            autoComplete="new-password"
            required
          />
          {queryError ? (
            <p style={{ color: "var(--peach)", fontSize: 13, marginTop: 12 }}>
              Lien invalide ou expiré. Demande un nouveau lien.
            </p>
          ) : null}
          {error ? <p style={{ color: "var(--peach)", fontSize: 13, marginTop: 12 }}>{error}</p> : null}
          <button className="btn btn--lime btn--full btn--lg" type="submit" disabled={pending} style={{ marginTop: 16 }}>
            {pending ? "Enregistrement…" : "Enregistrer le mot de passe"} <Icon name="arrowRight" />
          </button>
        </form>
        <p className="auth-bottom-note">
          <Link href="/mot-de-passe-oublie">Demander un nouveau lien</Link>
        </p>
      </div>
    </div>
  );
}
