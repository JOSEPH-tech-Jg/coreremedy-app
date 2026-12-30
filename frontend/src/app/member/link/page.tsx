"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useApiFetch } from "@/lib/useApiFetch";

type Circle = { id: number; name: string; description: string; category: string; capacity: number };

const categoryStyles: Record<string, string> = {
  finance: "border-gold/40 text-gold-light bg-gold/10",
  family: "border-gold/30 text-gold-light bg-gold/5",
  career: "border-gold/40 text-gold-light bg-gold/10",
  business: "border-gold/40 text-gold-light bg-gold/10",
  wellbeing: "border-gold/30 text-gold-light bg-gold/5",
};

export default function LinkTool() {
  const { api } = useAuth();
  const { data: circles } = useApiFetch<Circle[]>("/api/v1/link/circles", api);
  const { data: mine, refetch } = useApiFetch<Circle[]>("/api/v1/link/my-circles", api);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const joinedIds = new Set((mine ?? []).map((m) => m.id));

  async function join(id: number) {
    const res = await api("/api/v1/link/circles/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ circle_id: id }),
    });
    if (res.ok) {
      refetch();
      setMsg({ ok: true, text: "Welcome to your new circle. Connection is a root — feed it." });
    } else {
      setMsg({ ok: false, text: "Could not join. The circle may be full." });
    }
  }

  async function leave(id: number) {
    await api(`/api/v1/link/circles/${id}/leave`, { method: "POST" });
    refetch();
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Root 06 · Link</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Link root</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          Structured, moderated peer circles by life stage and need. Connection should be safe before
          it is anything else.
        </p>
      </div>

      {msg && (
        <p className={`hub-alert ${msg.ok ? "hub-alert-success" : "hub-alert-danger"}`}>{msg.text}</p>
      )}

      {(mine?.length ?? 0) > 0 && (
        <div className="hub-card border-gold/30 bg-gold/5 p-6">
          <p className="font-display font-bold text-gold-light">Your circles</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {mine?.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-xl bg-white/5 p-4">
                <div>
                  <p className="font-bold text-gold-light">{c.name}</p>
                  <p className="hub-muted text-xs">{c.description}</p>
                </div>
                <button onClick={() => leave(c.id)} className="shrink-0 text-sm font-bold text-white/40 transition hover:text-gold-light">
                  Leave
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="hub-eyebrow">Available circles</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {circles?.map((c) => (
            <div key={c.id} className="hub-card p-6">
              <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${categoryStyles[c.category] ?? "border-white/20 text-white/60 bg-white/5"}`}>
                {c.category}
              </span>
              <p className="mt-3 font-display text-lg font-bold text-gold-light">{c.name}</p>
              <p className="hub-muted mt-1 text-sm">{c.description}</p>
              <p className="mt-2 text-xs text-white/40">Capacity {c.capacity}</p>
              <button
                onClick={() => (joinedIds.has(c.id) ? leave(c.id) : join(c.id))}
                className={`mt-4 w-full rounded-full px-5 py-2 text-sm font-bold transition ${
                  joinedIds.has(c.id)
                    ? "hub-btn-ghost"
                    : "hub-btn-gold"
                }`}
              >
                {joinedIds.has(c.id) ? "Joined ✓" : "Join circle"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
