"use client";

import { authClient } from "@/lib/auth-client";
import { initials } from "@/lib/format";
import { Icon } from "@/components/icons";
import { useAuthModal } from "@/components/auth/auth-modal-provider";

type NavUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  avatarUrl?: string | null;
};

export function AuthNav({ mobile = false }: { mobile?: boolean }) {
  const { openAuth } = useAuthModal();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user as NavUser | undefined;

  if (isPending) {
    return <span className="header-login" aria-hidden="true" />;
  }

  if (user) {
    const name =
      String(user.name ?? "").trim() || user.email?.split("@")[0] || "Taupin MEDIL";
    const avatarUrl = String(user.avatarUrl || user.image || "").trim();
    const firstName = name.split(" ")[0];

    return (
      // Plain anchor: a full navigation always hits the server session check
      // instead of a stale client-side prefetch/router-cache redirect.
      <a className="profile-chip" href="/profil" aria-label="Ouvrir mon espace">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="user-avatar user-avatar--photo" src={avatarUrl} alt="" referrerPolicy="no-referrer" />
        ) : (
          <span className="user-avatar">{initials(name)}</span>
        )}
        <span>{firstName}</span>
        <Icon name="chevronDown" />
      </a>
    );
  }

  return (
    <>
      <button className="header-login" type="button" onClick={() => openAuth("login")}>
        Connexion
      </button>
      <button className="btn btn--lime btn--sm" type="button" onClick={() => openAuth("signup")}>
        {mobile ? "Rejoindre MEDIL" : "Rejoindre"}
        {!mobile && (
          <span className="btn-orb">
            <Icon name="arrowUpRight" />
          </span>
        )}
      </button>
    </>
  );
}
