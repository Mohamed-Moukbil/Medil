"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import { getSaveState, toggleSave } from "@/lib/personal/actions";
import { useAuthModal } from "@/components/auth/auth-modal-provider";

type SaveButtonProps = {
  itemType: "course" | "exercise";
  itemId: string;
  title: string;
  className?: string;
  initialSaved?: boolean;
};

export function SaveButton({
  itemType,
  itemId,
  title,
  className = "icon-button",
  initialSaved,
}: SaveButtonProps) {
  const router = useRouter();
  const [saved, setSaved] = useState(initialSaved ?? false);
  const [ready, setReady] = useState(initialSaved !== undefined);
  const [pending, startTransition] = useTransition();
  const { openAuth } = useAuthModal();

  useEffect(() => {
    if (initialSaved !== undefined) return;

    let mounted = true;
    getSaveState(itemType, itemId)
      .then((result) => {
        if (!mounted) return;
        if (result.ok) setSaved(result.saved);
        setReady(true);
      })
      .catch(() => {
        if (mounted) setReady(true);
      });

    return () => {
      mounted = false;
    };
  }, [initialSaved, itemId, itemType]);

  const onClick = () => {
    startTransition(async () => {
      const result = await toggleSave({ itemType, itemId, saved: !saved });
      if (result.ok) {
        setSaved(result.saved);
        router.refresh();
        return;
      }
      if (result.error === "auth") {
        openAuth("login");
      } else {
        console.error("[medil] save failed:", result.error);
      }
    });
  };

  return (
    <button
      className={`btn btn--outline ${saved ? "is-saved" : ""}`}
      type="button"
      aria-label={`${saved ? "Retirer" : "Enregistrer"} ${itemType === "course" ? "le cours" : "l’exercice"} ${title}`}
      aria-pressed={saved}
      onClick={onClick}
      disabled={pending || !ready}
    >
      <Icon name="bookmark" />
    </button>
  );
}
