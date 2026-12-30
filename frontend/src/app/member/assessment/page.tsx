"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/lib/auth";

const questions = [
  { key: "health", root: "Health", q: "When you have a health worry, do you know where to get trusted, affordable help?" },
  { key: "finance", root: "Finance", q: "Could you survive an unexpected expense of one week's income without borrowing at high cost?" },
  { key: "truth", root: "Truth", q: "Do you feel able to tell true information from false information in your daily life?" },
  { key: "link", root: "Link", q: "Do you have people you can genuinely turn to when things get hard?" },
  { key: "time", root: "Time", q: "Do you feel you have enough control over your time to do what matters most?" },
  { key: "skill", root: "Skill", q: "Do you have a clear path to the skills and opportunities you need?" },
  { key: "safety", root: "Safety", q: "Do you feel protected from scams, fraud, and bad deals in your everyday transactions?" },
];

const labels = ["Strongly disagree", "Disagree", "Not sure", "Agree", "Strongly agree"];

const rootKeys = ["health", "finance", "truth", "link", "time", "skill", "safety"];

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;

export default function AssessmentPage() {
  const { api } = useAuth();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{ resilience_index: number; scores: Record<string, number> } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const answered = Object.keys(answers).length;

  async function submit() {
    if (answered < questions.length) {
      setError("Please answer all seven questions.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const res = await api("/api/v1/assessment/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!res.ok) throw new Error("Could not save your results.");
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">The resilience check</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Resilience check</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          Seven honest questions — one per root — plus the validated Brief Resilience Scale. There are
          no wrong answers; this builds your starting resilience index and shows which roots need the
          most attention.
        </p>
      </div>

      {!result ? (
        <>
          <div className="space-y-4">
            {questions.map((item) => (
              <div key={item.key} className="hub-card p-6">
                <div className="flex items-start justify-between gap-4">
                  <p className="font-display font-bold text-white/90">
                    <span className="mr-2 text-gold">{item.root}:</span>
                    {item.q}
                  </p>
                </div>
                <div className="mt-4 grid grid-cols-5 gap-2">
                  {labels.map((l, i) => {
                    const val = i + 1;
                    const selected = answers[item.key] === val;
                    return (
                      <button
                        key={l}
                        onClick={() => setAnswers((a) => ({ ...a, [item.key]: val }))}
                        className={`rounded-xl border px-2 py-2 text-center text-xs font-semibold transition ${
                          selected
                            ? "border-gold bg-gold/20 text-gold-light"
                            : "border-white/15 text-white/60 hover:border-gold/60 hover:text-gold-light"
                        }`}
                      >
                        {l}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {error && <p className="hub-alert hub-alert-danger">{error}</p>}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="hub-muted text-sm">
              {answered} of {questions.length} answered
            </p>
            <button
              onClick={submit}
              disabled={busy}
              className="hub-btn-gold"
            >
              {busy ? "Calculating…" : "Get my resilience index"}
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-6">
          <div className="hub-banner">
            <div className="relative z-10 flex flex-wrap items-center justify-center gap-10 sm:justify-between">
              <div className="max-w-sm">
                <p className="hub-eyebrow">Your resilience index</p>
                <p className="hub-stat-num mt-2 text-6xl!">{result.resilience_index}</p>
                <p className="hub-muted mt-1 text-sm">out of 100 — measured across seven roots</p>
              </div>
              <svg className="hub-ring" viewBox="0 0 120 120">
                <defs>
                  <linearGradient id="hubGoldGradResult" x1="0" y1="0" x2="1" y2="1">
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
                  strokeDashoffset={RING_C - (Math.min(100, result.resilience_index) / 100) * RING_C}
                  strokeLinecap="round"
                  style={{ stroke: "url(#hubGoldGradResult)" }}
                />
              </svg>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {rootKeys.map((key) => {
              const score = result.scores[key];
              const meta = questions.find((q) => q.key === key)!;
              const tone = score >= 70 ? "text-gold-light" : score >= 45 ? "text-gold" : "text-white/55";
              return (
                <div key={key} className="hub-card p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-display font-bold text-gold-light">{meta.root} root</p>
                    <p className={`font-display text-lg font-bold ${tone}`}>{Math.round(score)}</p>
                  </div>
                  <div className="hub-progress-track mt-3">
                    <div className="hub-progress-fill" style={{ width: `${score}%` }} />
                  </div>
                </div>
              );
            })}

            <div className="hub-card p-5">
              <p className="font-display font-bold text-gold-light">Brief Resilience Scale</p>
              <p className="hub-muted mt-1 text-sm">Peer-reviewed 6-item instrument (BRS)</p>
              <p className="mt-3 text-sm">
                Mean score: <span className="font-display text-lg font-bold text-gold-light">{result.scores.resilience_brs}</span>
                <span className="ml-2">· Band: <span className="font-semibold text-gold">{result.scores.resilience_band}</span></span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/member" className="hub-btn-gold">
              Go to my dashboard
            </Link>
            <button
              onClick={() => {
                setResult(null);
                setAnswers({});
              }}
              className="hub-btn-ghost"
            >
              Retake the check
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
