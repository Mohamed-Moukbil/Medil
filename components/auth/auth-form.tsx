"use client";

import Link from "next/link";
import { useSyncExternalStore, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { GoogleIcon, GithubIcon } from "@/components/icons";
import { Icon } from "@/components/icons";

type AuthFormProps = {
  mode: "login" | "signup";
  onModeChange?: (mode: "login" | "signup") => void;
  onSuccess?: () => void;
};

/** Read a query param without breaking hydration (server snapshot is null). */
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

/** Keep post-auth redirects on this origin. */
function safeNext(value: string | null, fallback = "/profil"): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }
  return value;
}

function authErrorMessage(message: string | undefined, fallback: string): string {
  if (!message) return fallback;
  if (/email.*not.*verified|verification/i.test(message)) {
    return "Confirme ton adresse e-mail avant de te connecter. Un nouvel e-mail vient de t’être envoyé.";
  }
  if (/invalid email or password|invalid password/i.test(message)) {
    return "Adresse e-mail ou mot de passe incorrect.";
  }
  if (/user already exists/i.test(message)) {
    return "Un compte existe déjà avec cette adresse e-mail.";
  }
  return message;
}

export function AuthForm({ mode, onModeChange, onSuccess }: AuthFormProps) {
  const router = useRouter();
  const isLogin = mode === "login";
  const queryError = useSearchParam("error");
  const nextParam = useSearchParam("next");
  const registeredParam = useSearchParam("registered");
  const resetParam = useSearchParam("reset");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const notice =
    registeredParam === "1"
      ? "Compte créé. Vérifie ta boîte mail pour confirmer ton adresse e-mail."
      : resetParam === "1"
        ? "Mot de passe mis à jour. Tu peux maintenant te connecter."
        : null;
  const displayError = error ?? queryError;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const name = String(formData.get("name") ?? "").trim();
    const next = safeNext(nextParam);
    const callbackURL = `${window.location.origin}${next}`;

    try {
      if (isLogin) {
        const { error: signInError } = await authClient.signIn.email({
          email,
          password,
          callbackURL,
        });
        if (signInError) throw new Error(signInError.message);
      } else {
        const { error: signUpError } = await authClient.signUp.email({
          email,
          password,
          name,
          callbackURL,
        });
        if (signUpError) throw new Error(signUpError.message);
      }

      if (onSuccess) {
        onSuccess();
      } else if (isLogin) {
        router.push(next);
      } else {
        router.push(`/connexion?registered=1&next=${encodeURIComponent(next)}`);
      }
      router.refresh();
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "La connexion a échoué.";
      setError(authErrorMessage(message, "La connexion a échoué."));
    } finally {
      setPending(false);
    }
  }

  async function handleSocial(provider: "google" | "github") {
    setError(null);
    const next = safeNext(nextParam);
    const { error: oauthError } = await authClient.signIn.social({
      provider,
      callbackURL: `${window.location.origin}${next}`,
    });
    if (oauthError) {
      setError(authErrorMessage(oauthError.message, "La connexion a échoué."));
    }
  }

  return (
    <div className="auth-modal">
      <div className="auth-art">
        <span className="auth-art-mark">M</span>
        <p className="eyebrow eyebrow--light">
          <span className="eyebrow-dot" />
          MEDIL
        </p>
        <h2>{isLogin ? "Content de te revoir." : "Bienvenue dans la promo."}</h2>
        <p>
          {isLogin
            ? "Retrouve tes cours, tes exercices et tes discussions."
            : "Cours, exos, concours et une communauté qui avance ensemble."}
        </p>
        <ul className="auth-art-list">
          <li>
            <Icon name="checkCircle" /> Annales officielles des concours
          </li>
          <li>
            <Icon name="checkCircle" /> Cours complets, MPSI → MP / PSI
          </li>
          <li>
            <Icon name="checkCircle" /> Forum d’entraide entre taupins
          </li>
        </ul>
        <div className="auth-quote">
          <p>« Le bon déclic, au bon moment. C’est tout ce que je demandais à une plateforme de prépa. »</p>
          <span>
            <span className="mini-avatar avatar--lime">LB</span> Lina, MP* à Ginette
          </span>
        </div>
        <div className="auth-art-stars" aria-hidden="true">
          ✦ ✦
        </div>
      </div>
      <div className="auth-form-side">
        <div className="auth-switch">
          {onModeChange ? (
            <>
              <button
                type="button"
                className={isLogin ? "" : "is-active"}
                onClick={() => onModeChange("signup")}
              >
                S’inscrire
              </button>
              <button
                type="button"
                className={isLogin ? "is-active" : ""}
                onClick={() => onModeChange("login")}
              >
                Se connecter
              </button>
            </>
          ) : (
            <>
              <Link className={isLogin ? "" : "is-active"} href="/inscription">
                S’inscrire
              </Link>
              <Link className={isLogin ? "is-active" : ""} href="/connexion">
                Se connecter
              </Link>
            </>
          )}
        </div>
        <h3>{isLogin ? "Se connecter" : "Créer ton compte"}</h3>
        <p className="auth-form-sub">{isLogin ? "Ton espace t’attend." : "Gratuit. En moins de trente secondes."}</p>
        <div className="auth-socials">
          <button type="button" className="btn btn--outline btn--full auth-social-btn" onClick={() => handleSocial("google")}>
            <GoogleIcon className="auth-social-icon" />
            Continuer avec Google
          </button>
          <button type="button" className="btn btn--dark btn--full auth-social-btn auth-social-btn--github" onClick={() => handleSocial("github")}>
            <GithubIcon className="auth-social-icon" />
            Continuer avec GitHub
          </button>
        </div>
        <div className="auth-divider">
          <span>ou par e-mail</span>
        </div>
        <form onSubmit={handleSubmit}>
          {!isLogin ? (
            <>
              <label className="field-label" htmlFor="auth-name">
                Prénom et nom
              </label>
              <input className="input" id="auth-name" name="name" type="text" placeholder="Ex. Sami El Amrani" autoComplete="name" required />
            </>
          ) : null}
          <label className="field-label" htmlFor="auth-email">
            Adresse e-mail
          </label>
          <input className="input" id="auth-email" name="email" type="email" placeholder="toi@exemple.fr" autoComplete="email" required />
          <label className="field-label" htmlFor="auth-password">
            Mot de passe
          </label>
          <input
            className="input"
            id="auth-password"
            name="password"
            type="password"
            placeholder="8 caractères minimum"
            minLength={8}
            autoComplete={isLogin ? "current-password" : "new-password"}
            required
          />
          {isLogin ? (
            <p style={{ marginTop: 10, fontSize: 12 }}>
              <Link href="/mot-de-passe-oublie" style={{ color: "var(--ink-muted)" }}>
                Mot de passe oublié ?
              </Link>
            </p>
          ) : null}
          {notice ? <p style={{ color: "var(--ink-muted)", fontSize: 13, marginTop: 12 }}>{notice}</p> : null}
          {displayError ? <p style={{ color: "var(--peach)", fontSize: 13, marginTop: 12 }}>{displayError}</p> : null}
          <button className="btn btn--lime btn--full btn--lg" type="submit" disabled={pending} style={{ marginTop: 16 }}>
            {pending ? "Un instant…" : isLogin ? "Entrer dans mon espace" : "Rejoindre MEDIL"} <Icon name="arrowRight" />
          </button>
        </form>
        <p className="auth-bottom-note">
          {isLogin ? "Pas encore de compte ?" : "Déjà un compte ?"}{" "}
          {onModeChange ? (
            <button type="button" onClick={() => onModeChange(isLogin ? "signup" : "login")}>
              {isLogin ? "S’inscrire" : "Se connecter"}
            </button>
          ) : (
            <Link href={isLogin ? "/inscription" : "/connexion"}>{isLogin ? "S’inscrire" : "Se connecter"}</Link>
          )}
        </p>
      </div>
    </div>
  );
}
