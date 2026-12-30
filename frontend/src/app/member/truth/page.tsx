"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useApiFetch } from "@/lib/useApiFetch";

type FactCheck = { id: number; claim: string; verdict: string; confidence: number; created_at: string };

export default function TruthTool() {
  const { api } = useAuth();
  const { data: checks, refetch } = useApiFetch<FactCheck[]>("/api/v1/truth/fact-checks", api);
  const [claim, setClaim] = useState("");
  const [result, setResult] = useState<FactCheck | null>(null);
  const [busy, setBusy] = useState(false);

  async function check(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await api("/api/v1/truth/fact-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ claim }),
      });
      if (res.ok) {
        const data = await res.json();
        setResult(data);
        setClaim("");
        refetch();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Root 05 · Truth</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Truth root</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          Know what&apos;s real in a noisy world. This demo fact-checker gives an honest first signal —
          and shows you the standard before you trust anything.
        </p>
      </div>

      <form onSubmit={check} className="hub-card p-6">
        <label className="hub-label">Paste a claim you want to check</label>
        <textarea
          value={claim}
          onChange={(e) => setClaim(e.target.value)}
          rows={2}
          required
          placeholder="e.g. Do vaccines cause autism?"
          className="hub-input"
        />
        <button
          type="submit"
          disabled={busy}
          className="hub-btn-gold mt-4"
        >
          {busy ? "Checking…" : "Check claim"}
        </button>
      </form>

      {result && (
        <div className="hub-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-lg font-bold text-gold-light">Verdict: {result.verdict}</p>
            <span className="hub-chip">
              confidence {Math.round(result.confidence * 100)}%
            </span>
          </div>
          <p className="hub-muted mt-2 text-sm leading-relaxed">
            This is a starting signal, not a final answer. Real fact-checking at COREREMEDY cites dated,
            reviewed sources. Always verify important claims with more than one source.
          </p>
        </div>
      )}

      <div className="hub-card p-6">
        <p className="font-display font-bold text-gold-light">Your recent checks</p>
        <ul className="mt-3 space-y-2">
          {checks?.length === 0 && (
            <li className="hub-muted text-sm">No checks yet. Try something you&apos;ve heard.</li>
          )}
          {checks?.map((c) => (
            <li key={c.id} className="flex items-center justify-between gap-4 rounded-xl bg-white/5 px-4 py-2 text-sm">
              <span className="truncate text-white/80">{c.claim}</span>
              <span className="shrink-0 font-semibold text-gold-light">{c.verdict}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
