"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { useApiFetch } from "@/lib/useApiFetch";
import { roots } from "@/lib/roots";

type DashboardData = {
  resilience_index: number | null;
  latest_assessment: { id: number; scores: Record<string, number>; created_at: string } | null;
  savings_total: number;
  focus_minutes_this_week: number;
  active_skills: { id: number; skill: string; progress: number; target: number }[];
  recent_fact_checks: { id: number; claim: string; verdict: string }[];
};

const rootMeta = roots.map((r) => ({ slug: r.slug, name: r.name, icon: r.icon }));

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;

function scoreTone(v: number) {
  if (v >= 70) return "text-gold-light";
  if (v >= 45) return "text-gold";
  return "text-white/55";
}

export default function MemberDashboard() {
  const { user, api } = useAuth();
  const { data, error } = useApiFetch<DashboardData>("/api/v1/dashboard/", api);

  if (error) {
    return (
      <div className="hub-alert hub-alert-danger">{error} Make sure the API is running.</div>
    );
  }
  if (!data) {
    return (
      <div className="hub-card p-12 text-center hub-muted">
        <span className="hub-chip">Opening your universe</span>
        <p className="mt-4">Loading your hub…</p>
      </div>
    );
  }

  const scores = data.latest_assessment?.scores ?? {};
  const hasAssessment = data.latest_assessment !== null;
  const index = data.resilience_index ?? 0;
  const dashOffset = RING_C - (Math.min(100, Math.max(0, index)) / 100) * RING_C;

  return (
    <div className="space-y-6">
      {!user?.email_verified && (
        <div className="hub-alert hub-alert-danger flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-white/85">
            <strong>One more step:</strong> verify your email so we can protect your account.
          </p>
          <Link href="/member/settings" className="hub-btn-ghost px-4! py-1.5! text-xs!">
            Check status
          </Link>
        </div>
      )}

      {/* Hero banner */}
      <div className="hub-banner">
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-lg">
            <p className="hub-eyebrow">Your universe, at a glance</p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-gold-light sm:text-3xl">
              {hasAssessment
                ? "Your resilience is measured, not imagined."
                : "Start your journey — it takes two minutes."}
            </h2>
            <p className="hub-muted mt-3 text-sm leading-relaxed">
              {hasAssessment
                ? "This is your starting point. Use the seven tools and watch it rise."
                : "Take the resilience check to map all seven roots and get your personal plan."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/member/assessment" className="hub-btn-gold">
                {hasAssessment ? "Re-check resilience" : "Start resilience check"}
              </Link>
              <Link href="/demo" className="hub-btn-ghost">
                How to use the hub
              </Link>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <svg className="hub-ring" viewBox="0 0 120 120">
              <defs>
                <linearGradient id="hubGoldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f0dc9a" />
                  <stop offset="50%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#b8860b" />
                </linearGradient>
              </defs>
              <circle className="ring-bg" cx="60" cy="60" r={RING_R} strokeWidth="7" fill="none" />
              <circle
                className="ring-fg"
                cx="60"
                cy="60"
                r={RING_R}
                strokeWidth="7"
                fill="none"
                strokeDasharray={RING_C}
                strokeDashoffset={hasAssessment ? dashOffset : RING_C}
                strokeLinecap="round"
              />
            </svg>
            <div className="hub-ring-num">
              <p className="font-display text-4xl font-bold text-gold-light">
                {hasAssessment ? Math.round(index) : "—"}
              </p>
              <p className="text-[0.65rem] uppercase tracking-widest text-white/45">
                resilience
              </p>
            </div>
            <p className="mt-2 text-[0.65rem] uppercase tracking-widest text-white/45">
              index / 100
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="hub-card hub-stat p-6">
          <p className="hub-stat-num">${data.savings_total.toFixed(0)}</p>
          <p className="hub-stat-lbl">saved toward goals</p>
        </div>
        <div className="hub-card hub-stat p-6">
          <p className="hub-stat-num">{data.focus_minutes_this_week} min</p>
          <p className="hub-stat-lbl">focused this week</p>
        </div>
        <div className="hub-card hub-stat p-6">
          <p className="hub-stat-num">{data.active_skills.length}</p>
          <p className="hub-stat-lbl">skills in progress</p>
        </div>
      </div>

      {/* Roots */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-gold-light">The seven roots</h2>
          <Link href="/member/assessment" className="text-sm font-bold text-gold hover:underline">
            {hasAssessment ? "Update check →" : "Take check →"}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rootMeta.map((r) => {
            const score = scores[r.slug];
            return (
              <Link
                key={r.slug}
                href={`/member/${r.slug}`}
                className="hub-card hub-card-tilt p-5"
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "perspective(900px) rotateX(2deg) rotateY(-2deg) translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-xl">
                    {r.icon}
                  </span>
                  <span className={`font-display text-2xl font-bold ${score ? scoreTone(score) : "text-white/25"}`}>
                    {score ? Math.round(score) : "—"}
                  </span>
                </div>
                <p className="mt-4 font-display font-bold text-gold-light">{r.name} root</p>
                <div className="mt-3">
                  <div className="hub-progress-track">
                    <div
                      className="hub-progress-fill"
                      style={{ width: `${score ?? 0}%` }}
                    />
                  </div>
                </div>
                <p className="mt-3 text-xs text-white/45">
                  {hasAssessment ? "Enter this tool →" : "Complete the check to unlock your score"}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent activity */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="hub-card p-6">
          <h3 className="font-display font-bold text-gold-light">Skills in progress</h3>
          {data.active_skills.length === 0 ? (
            <p className="hub-muted mt-3 text-sm">No skills yet. Add one in the Skill root.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {data.active_skills.map((s) => (
                <li key={s.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-white/85">{s.skill}</span>
                    <span className="text-gold">{s.progress}%</span>
                  </div>
                  <div className="hub-progress-track mt-1.5">
                    <div className="hub-progress-fill" style={{ width: `${s.progress}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hub-card p-6">
          <h3 className="font-display font-bold text-gold-light">Recent fact-checks</h3>
          {data.recent_fact_checks.length === 0 ? (
            <p className="hub-muted mt-3 text-sm">Nothing checked yet. Ask the Truth root a question.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {data.recent_fact_checks.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-4 rounded-xl bg-white/5 px-4 py-2 text-sm">
                  <span className="truncate text-white/80">{c.claim}</span>
                  <span className="shrink-0 font-semibold text-gold-light">{c.verdict}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
