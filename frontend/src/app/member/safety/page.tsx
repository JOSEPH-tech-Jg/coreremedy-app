"use client";

import { useAuth } from "@/lib/auth";
import { useApiFetch } from "@/lib/useApiFetch";

type Alert = { id: number; title: string; description: string; severity: string; published_at: string };
type CrisisContact = { id: number; country: string; name: string; phone: string; url: string };

export default function SafetyTool() {
  const { api } = useAuth();
  const { data: alerts } = useApiFetch<Alert[]>("/api/v1/safety/alerts", api);
  const { data: crisis } = useApiFetch<CrisisContact[]>("/api/v1/assessment/crisis-resources", api);

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Root 07 · Safety</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Safety root</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          Your scam and fraud alert network. When a new scam appears in your community, this is where
          you hear about it first.
        </p>
      </div>

      {/* Crisis block — always first, always visible */}
      <div className="hub-card border-red-500/40 bg-red-950/30 p-6">
        <p className="font-display text-lg font-bold text-red-300">If you are in crisis, you are not alone.</p>
        <p className="mt-2 text-sm leading-relaxed text-white/80">
          These lines are free, confidential, and staffed right now by trained people who want to
          help. You deserve to talk to someone.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {crisis?.map((c) => (
            <div key={c.id} className="rounded-xl bg-white/5 p-4">
              <p className="text-xs uppercase tracking-widest text-white/50">{c.country} · {c.name}</p>
              <a
                href={c.url || `tel:${c.phone.replace(/[^0-9+]/g, "")}`}
                className="mt-1 block font-display text-xl font-bold text-red-200 hover:text-white"
              >
                {c.phone}
              </a>
              {c.url && (
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xs text-white/60 underline">
                  {c.url.replace(/^https?:\/\//, "")} →
                </a>
              )}
            </div>
          ))}
          {(!crisis || crisis.length === 0) && (
            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-xs uppercase tracking-widest text-white/50">US & Canada</p>
              <a href="tel:988" className="mt-1 block font-display text-xl font-bold text-red-200 hover:text-white">
                988 Suicide & Crisis Lifeline
              </a>
              <a href="tel:988" className="mt-1 block text-xs text-white/60 underline">Call or text 988</a>
            </div>
          )}
        </div>
        <p className="mt-4 text-xs text-white/50">
          If your life is in immediate danger, call 911 (US/CA) or your local emergency number now.
        </p>
      </div>

      <div className="space-y-4">
        {(!alerts || alerts.length === 0) && (
          <p className="hub-card p-8 text-center hub-muted">
            No alerts right now. Stay sharp anyway.
          </p>
        )}
        {alerts?.map((a) => (
          <div key={a.id} className="hub-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-lg font-bold text-gold-light">{a.title}</p>
              <span className={`hub-chip ${a.severity === "high" ? "text-gold-light!" : ""}`}>
                {a.severity}
              </span>
            </div>
            <p className="hub-muted mt-2 text-sm leading-relaxed">{a.description}</p>
          </div>
        ))}
      </div>

      <div className="hub-card border-gold/40 bg-gold/5 p-6">
        <p className="font-display font-bold text-gold-light">The golden rule</p>
        <p className="hub-muted mt-2 text-sm leading-relaxed">
          Nobody legit ever pressures you to act instantly, pay to collect money, or share a one-time
          code. When in doubt, slow down, verify, and talk to someone you trust.
        </p>
      </div>
    </div>
  );
}
