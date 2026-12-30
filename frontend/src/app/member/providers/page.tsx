"use client";

import { useAuth } from "@/lib/auth";
import { useApiFetch } from "@/lib/useApiFetch";

type Provider = {
  id: number;
  name: string;
  kind: string;
  specialty: string;
  region: string;
  website: string;
  about: string;
  verification: string;
};

const kindTone: Record<string, string> = {
  therapist: "text-gold-light",
  counselor: "text-gold-light",
  coach: "text-gold-light",
  financial: "text-gold-light",
  legal: "text-gold-light",
};

export default function ProvidersTool() {
  const { api } = useAuth();
  const { data: providers, error } = useApiFetch<Provider[]>("/api/v1/providers", api);

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Connection · Root 06</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Verified providers</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          Hand-vetted professionals across mental health, financial, and legal care. Every listing is
          verified by COREREMEDY before it appears here — and reviewed regularly.
        </p>
      </div>

      {error && <p className="hub-alert hub-alert-danger">{error}</p>}
      {!error && (!providers || providers.length === 0) && (
        <p className="hub-card p-8 text-center hub-muted">
          No providers yet. We&apos;re reviewing new partners now.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {providers?.map((p) => (
          <article key={p.id} className="hub-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-lg font-bold text-gold-light">{p.name}</p>
                <p className="mt-1 text-sm text-white/60">
                  {p.specialty} · {p.region}
                </p>
              </div>
              <span className="hub-chip">
                <span className={`font-semibold ${kindTone[p.kind] ?? "text-white/70"}`}>{p.kind}</span>
              </span>
            </div>
            <p className="hub-muted mt-3 text-sm leading-relaxed">{p.about}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-white/45">✓ {p.verification}</span>
              {p.website && (
                <a
                  href={p.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hub-btn-ghost px-4! py-1.5! text-xs!"
                >
                  Visit →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="hub-card border-gold/40 bg-gold/5 p-6">
        <p className="font-display font-bold text-gold-light">How verification works</p>
        <p className="hub-muted mt-2 text-sm leading-relaxed">
          Providers must hold current credentials, pass a background review, and agree to our code of
          conduct. Verification is re-run every 12 months. If a provider fails to renew, their listing
          is removed immediately.
        </p>
      </div>
    </div>
  );
}