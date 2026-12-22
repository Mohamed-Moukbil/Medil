"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  changeEmail,
  changePassword,
  updateProfile,
} from "@/lib/profile/actions";
import { Icon } from "@/components/icons";
import { initials } from "@/lib/format";

type ProfileSettingsProps = {
  initialName: string;
  initialGrade: string;
  initialAvatarUrl: string;
  initialEmail: string;
};

type Feedback = { kind: "success" | "error"; text: string } | null;

async function compressImage(file: File): Promise<string> {
  try {
    const bitmap = await createImageBitmap(file);
    const maxSize = 256;
    const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close?.();
    return canvas.toDataURL("image/jpeg", 0.82);
  } catch {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ""));
      reader.onerror = () => reject(new Error("file"));
      reader.readAsDataURL(file);
    });
  }
}

function FeedbackMessage({ feedback }: { feedback: Feedback }) {
  if (!feedback) return null;
  return (
    <p
      className={`settings-feedback settings-feedback--${feedback.kind}`}
      role={feedback.kind === "error" ? "alert" : "status"}
    >
      <span className="settings-feedback-dot" aria-hidden="true" />
      {feedback.text}
    </p>
  );
}

export function ProfileSettings({
  initialName,
  initialGrade,
  initialAvatarUrl,
  initialEmail,
}: ProfileSettingsProps) {
  const router = useRouter();

  const [name, setName] = useState(initialName);
  const [grade, setGrade] = useState(initialGrade);
  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl);
  const [profileFeedback, setProfileFeedback] = useState<Feedback>(null);
  const [profilePending, startProfileTransition] = useTransition();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordFeedback, setPasswordFeedback] = useState<Feedback>(null);
  const [passwordPending, startPasswordTransition] = useTransition();

  const [newEmail, setNewEmail] = useState("");
  const [emailFeedback, setEmailFeedback] = useState<Feedback>(null);
  const [emailPending, startEmailTransition] = useTransition();

  const onAvatarFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setProfileFeedback({ kind: "error", text: "Fichier image requis." });
      input.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setProfileFeedback({ kind: "error", text: "Image trop volumineuse (max 5 Mo)." });
      input.value = "";
      return;
    }

    try {
      const dataUrl = await compressImage(file);
      setAvatarUrl(dataUrl);
      setProfileFeedback(null);
    } catch {
      setProfileFeedback({ kind: "error", text: "Impossible de lire l’image." });
    } finally {
      input.value = "";
    }
  };

  const saveProfile = () => {
    setProfileFeedback(null);
    startProfileTransition(async () => {
      const result = await updateProfile({ name, grade, avatarUrl });
      if (result.ok) {
        setProfileFeedback({ kind: "success", text: "Profil mis à jour." });
        router.refresh();
      } else {
        setProfileFeedback({ kind: "error", text: result.message });
      }
    });
  };

  const savePassword = () => {
    setPasswordFeedback(null);
    startPasswordTransition(async () => {
      const result = await changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      if (result.ok) {
        setPasswordFeedback({ kind: "success", text: "Mot de passe mis à jour." });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setPasswordFeedback({ kind: "error", text: result.message });
      }
    });
  };

  const saveEmail = () => {
    setEmailFeedback(null);
    startEmailTransition(async () => {
      const result = await changeEmail({ newEmail });
      if (result.ok) {
        setEmailFeedback({
          kind: "success",
          text: "Un e-mail de confirmation a été envoyé à la nouvelle adresse.",
        });
        setNewEmail("");
      } else {
        setEmailFeedback({ kind: "error", text: result.message });
      }
    });
  };

  return (
    <div className="profile-settings">
      <header className="profile-panel-head profile-panel-head--settings">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Paramètres du compte
          </p>
          <h2>Gérer mon profil</h2>
          <p className="profile-panel-sub">
            Mets à jour ton identité, ton mot de passe et ton adresse e-mail.
          </p>
        </div>
      </header>

      <form
        className="settings-card"
        onSubmit={(event) => {
          event.preventDefault();
          saveProfile();
        }}
      >
        <div className="settings-card-head">
          <span className="settings-card-icon">
            <Icon name="user" />
          </span>
          <div>
            <h3>Profil public</h3>
            <p>Ton nom et ton niveau sont visibles sur le forum.</p>
          </div>
        </div>

        <div className="settings-avatar-row">
          <div className="settings-avatar-preview">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatarUrl} alt="Aperçu de la photo de profil" referrerPolicy="no-referrer" />
            ) : (
              <span>{initials(name || "ME")}</span>
            )}
          </div>
          <div className="settings-avatar-fields">
            <div>
              <label className="field-label" htmlFor="profile-avatar-file">
                Photo de profil
              </label>
              <input
                id="profile-avatar-file"
                className="input settings-file-input"
                type="file"
                accept="image/*"
                onChange={onAvatarFile}
              />
              <span className="settings-help">
                JPG, PNG ou WebP (5 Mo max). Redimensionnée automatiquement.
              </span>
            </div>
            <div>
              <label className="field-label" htmlFor="profile-avatar-url">
                Ou une URL d’image
              </label>
              <input
                id="profile-avatar-url"
                className="input"
                type="url"
                placeholder="https://…"
                value={avatarUrl.startsWith("data:") ? "" : avatarUrl}
                onChange={(event) => setAvatarUrl(event.target.value)}
              />
              <span className="settings-help">Laisse vide pour retirer la photo.</span>
            </div>
          </div>
        </div>

        <div className="form-row settings-fields-row">
          <div>
            <label className="field-label" htmlFor="profile-name">
              Nom affiché
            </label>
            <input
              id="profile-name"
              className="input"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Prénom et nom"
              autoComplete="name"
              maxLength={120}
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="profile-grade">
              Niveau / classe
            </label>
            <input
              id="profile-grade"
              className="input"
              type="text"
              value={grade}
              onChange={(event) => setGrade(event.target.value)}
              placeholder="Ex. MP2I à Hoche"
              maxLength={80}
            />
            <span className="settings-help">Laisse vide pour afficher « Membre MEDIL ».</span>
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn btn--lime" type="submit" disabled={profilePending}>
            {profilePending ? "Enregistrement…" : "Enregistrer le profil"}
            {!profilePending && <Icon name="checkCircle" />}
          </button>
          <FeedbackMessage feedback={profileFeedback} />
        </div>
      </form>

      <div className="settings-grid">
        <form
          className="settings-card"
          onSubmit={(event) => {
            event.preventDefault();
            savePassword();
          }}
        >
          <div className="settings-card-head">
            <span className="settings-card-icon settings-card-icon--sky">
              <Icon name="lock" />
            </span>
            <div>
              <h3>Mot de passe</h3>
              <p>8 caractères minimum. Les autres sessions seront déconnectées.</p>
            </div>
          </div>

          <div className="settings-stack">
            <div>
              <label className="field-label" htmlFor="profile-current-password">
                Mot de passe actuel
              </label>
              <input
                id="profile-current-password"
                className="input"
                type="password"
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="profile-new-password">
                Nouveau mot de passe
              </label>
              <input
                id="profile-new-password"
                className="input"
                type="password"
                placeholder="8 caractères minimum"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
            <div>
              <label className="field-label" htmlFor="profile-confirm-password">
                Confirmer le nouveau mot de passe
              </label>
              <input
                id="profile-confirm-password"
                className="input"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>
          </div>

          <div className="settings-actions">
            <button className="btn btn--outline" type="submit" disabled={passwordPending}>
              {passwordPending ? "Mise à jour…" : "Changer le mot de passe"}
            </button>
            <FeedbackMessage feedback={passwordFeedback} />
          </div>
        </form>

        <form
          className="settings-card"
          onSubmit={(event) => {
            event.preventDefault();
            saveEmail();
          }}
        >
          <div className="settings-card-head">
            <span className="settings-card-icon settings-card-icon--peach">
              <Icon name="mail" />
            </span>
            <div>
              <h3>Adresse e-mail</h3>
              <p>Un e-mail de confirmation sera envoyé à la nouvelle adresse.</p>
            </div>
          </div>

          <div className="settings-current-email">
            <span>Adresse actuelle</span>
            <strong>{initialEmail}</strong>
          </div>

          <div className="settings-stack">
            <div>
              <label className="field-label" htmlFor="profile-new-email">
                Nouvelle adresse e-mail
              </label>
              <input
                id="profile-new-email"
                className="input"
                type="email"
                placeholder="toi@exemple.fr"
                value={newEmail}
                onChange={(event) => setNewEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="settings-actions">
            <button
              className="btn btn--outline"
              type="submit"
              disabled={emailPending || !newEmail.trim()}
            >
              {emailPending ? "Envoi…" : "Changer l’e-mail"}
            </button>
            <FeedbackMessage feedback={emailFeedback} />
          </div>
        </form>
      </div>
    </div>
  );
}
