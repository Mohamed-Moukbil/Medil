import Link from "next/link";
import type { CSSProperties } from "react";
import { DeleteButton } from "@/components/admin/delete-button";
import {
  deleteReply,
  deleteThread,
  setReplyStatus,
  setThreadStatus,
} from "@/lib/admin/actions";
import { getAdminForumData } from "@/lib/admin/forum";
import type { ForumStatus } from "@/lib/content/types";

type ForumFilter = "all" | ForumStatus;

const FILTERS: Array<{ value: ForumFilter; label: string }> = [
  { value: "all", label: "Tous" },
  { value: "published", label: "Publiés" },
  { value: "hidden", label: "Masqués" },
  { value: "deleted", label: "Supprimés" },
];

const STATUS_LABELS: Record<ForumStatus, string> = {
  published: "Publié",
  hidden: "Masqué",
  deleted: "Supprimé",
};

function statusBadgeStyle(status: ForumStatus): CSSProperties {
  return {
    background:
      status === "published"
        ? "var(--lime-soft)"
        : status === "hidden"
          ? "var(--butter)"
          : "var(--rose)",
    color: "var(--ink)",
    padding: "3px 8px",
    borderRadius: 999,
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: ".06em",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
  };
}

function StatusBadge({ status }: { status: ForumStatus }) {
  return <span style={statusBadgeStyle(status)}>{STATUS_LABELS[status]}</span>;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function statusActionLabel(status: ForumStatus) {
  if (status === "published") return "Masquer";
  if (status === "hidden") return "Publier";
  return "Restaurer";
}

function nextStatus(status: ForumStatus): "published" | "hidden" {
  return status === "published" ? "hidden" : "published";
}

export default async function AdminForumPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const activeFilter: ForumFilter = FILTERS.some((filter) => filter.value === params.status)
    ? (params.status as ForumFilter)
    : "all";

  const { threads: allThreads, repliesByThread } = await getAdminForumData();

  const counts: Record<ForumFilter, number> = {
    all: allThreads.length,
    published: allThreads.filter((thread) => thread.status === "published").length,
    hidden: allThreads.filter((thread) => thread.status === "hidden").length,
    deleted: allThreads.filter((thread) => thread.status === "deleted").length,
  };

  const threads =
    activeFilter === "all"
      ? allThreads
      : allThreads.filter((thread) => thread.status === activeFilter);

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 20,
        }}
      >
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 750, marginBottom: 6 }}>Modération du forum</h1>
          <p style={{ color: "var(--ink-muted)", fontSize: 14 }}>
            Toutes les discussions, y compris masquées. Les commentaires peuvent être masqués ou supprimés.
          </p>
        </div>
        <Link href="/forum" className="btn btn--sm btn--outline">
          Voir le forum
        </Link>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        {FILTERS.map((filter) => (
          <Link
            key={filter.value}
            href={filter.value === "all" ? "/admin/forum" : `/admin/forum?status=${filter.value}`}
            className={`filter-pill${activeFilter === filter.value ? " is-active" : ""}`}
          >
            {filter.label}
            <span style={{ fontSize: 10, opacity: 0.7 }}>{counts[filter.value]}</span>
          </Link>
        ))}
      </div>

      {threads.length === 0 ? (
        <div
          style={{
            background: "var(--white)",
            borderRadius: 16,
            padding: 32,
            textAlign: "center",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <p style={{ color: "var(--muted)" }}>Aucune discussion pour ce filtre.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 16 }}>
          {threads.map((thread) => {
            const replies = repliesByThread.get(thread.id) ?? [];
            const preview = thread.excerpt?.trim() || thread.body;
            const previewText = preview.length > 220 ? `${preview.slice(0, 220)}…` : preview;

            return (
              <div
                key={thread.id}
                style={{
                  background: "var(--white)",
                  borderRadius: 16,
                  boxShadow: "var(--shadow-card)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    padding: 20,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ minWidth: 0, flex: "1 1 320px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        flexWrap: "wrap",
                        marginBottom: 8,
                      }}
                    >
                      <StatusBadge status={thread.status} />
                      <span style={{ fontSize: 12, color: "var(--muted)" }}>
                        {thread.category} · {thread.authorName?.trim() || "Anonyme"} · {formatDate(thread.createdAt)}
                      </span>
                      {thread.pinned ? (
                        <span style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)" }}>Épinglé</span>
                      ) : null}
                      {thread.locked ? (
                        <span style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)" }}>Verrouillé</span>
                      ) : null}
                    </div>
                    <h2 style={{ fontSize: 18, fontWeight: 700 }}>{thread.title}</h2>
                    <p
                      style={{
                        fontSize: 13,
                        color: "var(--muted)",
                        marginTop: 4,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {previewText}
                    </p>
                    <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 8 }}>
                      {replies.length} commentaire{replies.length > 1 ? "s" : ""} · {thread.views} vues
                    </p>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      flexShrink: 0,
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      justifyContent: "flex-end",
                    }}
                  >
                    <form
                      action={async () => {
                        "use server";
                        await setThreadStatus(thread.id, nextStatus(thread.status));
                      }}
                    >
                      <button className="btn btn--sm btn--outline" type="submit">
                        {statusActionLabel(thread.status)}
                      </button>
                    </form>
                    <DeleteButton
                      action={async () => {
                        "use server";
                        return deleteThread(thread.id);
                      }}
                      label={thread.status === "deleted" ? "Supprimer définitivement" : "Supprimer"}
                    />
                  </div>
                </div>

                <div style={{ borderTop: "1px solid var(--line)", background: "var(--cream)" }}>
                  {replies.length === 0 ? (
                    <p style={{ padding: "14px 20px", fontSize: 13, color: "var(--muted)" }}>
                      Aucun commentaire.
                    </p>
                  ) : (
                    <details open>
                      <summary
                        style={{
                          padding: "14px 20px",
                          cursor: "pointer",
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        Commentaires ({replies.length})
                      </summary>
                      <div style={{ display: "grid", gap: 1, background: "var(--line)" }}>
                        {replies.map((reply) => (
                          <div
                            key={reply.id}
                            style={{
                              background: "var(--white)",
                              padding: "14px 20px",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "flex-start",
                              gap: 16,
                              flexWrap: "wrap",
                            }}
                          >
                            <div style={{ minWidth: 0, flex: "1 1 320px" }}>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 8,
                                  flexWrap: "wrap",
                                  marginBottom: 6,
                                }}
                              >
                                <StatusBadge status={reply.status} />
                                <span style={{ fontSize: 12, fontWeight: 700 }}>
                                  {reply.authorName?.trim() || "Anonyme"}
                                </span>
                                <span style={{ fontSize: 12, color: "var(--muted)" }}>
                                  {formatDate(reply.createdAt)}
                                </span>
                              </div>
                              <p
                                style={{
                                  fontSize: 13,
                                  whiteSpace: "pre-wrap",
                                  overflowWrap: "anywhere",
                                }}
                              >
                                {reply.body}
                              </p>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                gap: 8,
                                flexShrink: 0,
                                alignItems: "flex-start",
                                flexWrap: "wrap",
                                justifyContent: "flex-end",
                              }}
                            >
                              <form
                                action={async () => {
                                  "use server";
                                  await setReplyStatus(reply.id, nextStatus(reply.status));
                                }}
                              >
                                <button className="btn btn--sm btn--outline" type="submit">
                                  {statusActionLabel(reply.status)}
                                </button>
                              </form>
                              <DeleteButton
                                action={async () => {
                                  "use server";
                                  return deleteReply(reply.id);
                                }}
                                label={reply.status === "deleted" ? "Supprimer définitivement" : "Supprimer"}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </details>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
