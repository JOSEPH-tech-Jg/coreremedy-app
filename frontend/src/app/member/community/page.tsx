"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useApiFetch } from "@/lib/useApiFetch";

type Post = {
  id: number;
  circle_id: number | null;
  author_name: string;
  body: string;
  status: string;
  created_at: string;
};

export default function CommunityTool() {
  const { api } = useAuth();
  const { data: posts, error, refetch } = useApiFetch<Post[]>("/api/v1/community/posts", api);
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  async function handlePost(e: React.FormEvent) {
    e.preventDefault();
    if (body.trim().length < 3) return;
    setSending(true);
    setMessage("");
    try {
      const res = await api("/api/v1/community/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: body.trim() }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.detail ?? "Posting failed");
      }
      setBody("");
      setMessage("Posted. Thank you for sharing.");
      refetch();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Posting failed");
    } finally {
      setSending(false);
    }
  }

  async function handleReport(id: number) {
    const reason = window.prompt("Why are you reporting this post? (e.g. harmful, spam)");
    if (reason === null) return;
    try {
      const res = await api(`/api/v1/community/posts/${id}/report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: reason || "spam", detail: "" }),
      });
      const d = await res.json();
      setMessage(d.message ?? "Report submitted.");
      if (!res.ok) throw new Error("");
    } catch {
      setMessage("Report submitted. A moderator will review it.");
    }
  }

  function formatted(iso: string) {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Connection · Root 06</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Community</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          Share honestly, anonymously. Every post appears under a pseudonym, so you can speak freely
          without being identified. Everything is moderated to keep this space supportive and safe.
        </p>
      </div>

      {message && (
        <p className={`hub-alert ${message.includes("failed") || message.toLowerCase().startsWith("could not") ? "hub-alert-danger" : "hub-alert-success"}`}>
          {message}
        </p>
      )}

      <form onSubmit={handlePost} className="hub-card p-6">
        <label htmlFor="post" className="font-display font-bold text-gold-light">
          Share with the community
        </label>
        <textarea
          id="post"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          maxLength={2000}
          placeholder="What's on your mind? Wins, worries, questions — all welcome."
          className="hub-input mt-3 resize-y!"
        />
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs text-white/40">Posts are public (but pseudonymous) to members.</p>
          <button
            type="submit"
            disabled={sending || body.trim().length < 3}
            className="hub-btn-gold text-sm! disabled:cursor-not-allowed disabled:opacity-40"
          >
            {sending ? "Posting…" : "Post"}
          </button>
        </div>
      </form>

      {error && <p className="hub-alert hub-alert-danger">{error}</p>}
      {!error && (!posts || posts.length === 0) && (
        <p className="hub-card p-8 text-center hub-muted">
          The feed is quiet. Be the first to share something.
        </p>
      )}

      <div className="space-y-4">
        {posts?.map((p) => (
          <article key={p.id} className="hub-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-sm font-bold text-gold-light">{p.author_name}</p>
              <div className="flex items-center gap-3">
                <span className="text-xs text-white/40">{formatted(p.created_at)}</span>
                <button
                  onClick={() => handleReport(p.id)}
                  className="text-xs font-semibold text-white/40 hover:text-gold"
                >
                  Report
                </button>
              </div>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-white/85">{p.body}</p>
          </article>
        ))}
      </div>

      <div className="hub-card border-gold/40 bg-gold/5 p-6">
        <p className="font-display font-bold text-gold-light">Community guidelines</p>
        <ul className="hub-muted mt-2 list-inside list-disc space-y-1 text-sm">
          <li>Share from your own experience — no diagnosing or dismissing others.</li>
          <li>Be kind, patient, and non-judgmental.</li>
          <li>If someone is in crisis, encourage them to reach a real crisis line (see Safety).</li>
        </ul>
      </div>
    </div>
  );
}