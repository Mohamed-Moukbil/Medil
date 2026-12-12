"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import { getCompleteState, toggleComplete } from "@/lib/personal/complete";
import { useAuthModal } from "@/components/auth/auth-modal-provider";

export function CompleteButton({
  itemId,
  initialCompleted,
}: {
  itemId: string;
  initialCompleted?: boolean;
}) {
  const [completed, setCompleted] = useState(initialCompleted ?? false);
  const [ready, setReady] = useState(initialCompleted !== undefined);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const { openAuth } = useAuthModal();

  useEffect(() => {
    if (initialCompleted !== undefined) return;

    let mounted = true;
    getCompleteState(itemId)
      .then((result) => {
        if (!mounted) return;
        if (result.ok) setCompleted(result.completed);
        setReady(true);
      })
      .catch(() => {
        if (mounted) setReady(true);
      });

    return () => {
      mounted = false;
    };
  }, [initialCompleted, itemId]);

  const onClick = () => {
    startTransition(async () => {
      const result = await toggleComplete({ itemId, completed: !completed });
      if (result.ok) {
        setCompleted(result.completed);
        router.refresh();
        return;
      }
      if (result.error === "auth") {
        openAuth("login");
      } else {
        console.error("[medil] complete failed:", result.error);
      }
    });
  };

  return (
    <button
      className={`btn btn--lime ${completed ? "is-active" : ""}`}
      type="button"
      onClick={onClick}
      disabled={pending || !ready}
    >
      <span>
        <small>Prochaine étape</small>
        {completed ? "Cours terminé" : "Marquer comme lu"}
      </span>
      <Icon name="arrowRight" />
    </button>
  );
}
