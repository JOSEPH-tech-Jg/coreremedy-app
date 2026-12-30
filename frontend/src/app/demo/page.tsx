"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { roots } from "@/lib/roots";

const journey = [
  {
    n: "1",
    title: "Create an account (or use the demo)",
    text: "Register in under a minute, or use the one-click demo account to skip straight to testing. Your account is free — the essentials are never paywalled.",
    action: { href: "/member/register", label: "Create free account" },
  },
  {
    n: "2",
    title: "Take the resilience check",
    text: "Seven plain-language questions, one per root. It takes about 2 minutes and gives you a 0–100 resilience index — your starting point, not a verdict.",
    action: { href: "/member/assessment", label: "Try the check" },
  },
  {
    n: "3",
    title: "Use the seven root tools",
    text: "Each root is a real tool: track savings goals, check symptoms, log focus time, build skills, fact-check claims, join peer circles, and read scam alerts.",
    action: { href: "/member", label: "Open your hub" },
  },
  {
    n: "4",
    title: "Watch the dashboard update",
    text: "Your savings total, weekly focus minutes, and active skills all update live. Re-check your resilience anytime to see your progress.",
    action: { href: "/member", label: "See your dashboard" },
  },
];

const toolCards = roots.map((r) => ({
  slug: r.slug,
  name: r.name,
  icon: r.icon,
  how: r.demo,
}));

const honestyNotes = [
  "Health triage sorts urgency — it never diagnoses.",
  "Fact-checker shows its sources and its limits.",
  "You can export or delete your data anytime.",
];

export default function DemoPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function demoSignIn() {
    setBusy(true);
    setError("");
    try {
      await login("demo@coreremedy.org", "demo12345");
      router.push("/member");
    } catch {
      setError("Demo sign-in failed. Make sure the API is running and seeded.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-ink/10 bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
            Try it now
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
            See COREREMEDY work — in about two minutes.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
            Every tool below is live and fully functional. The demo account is pre-filled with
            realistic sample data so you can test everything immediately.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={demoSignIn}
              disabled={busy}
              className="rounded-full bg-secondary px-8 py-3.5 font-bold text-white transition hover:opacity-90 disabled:opacity-60"
            >
              {busy ? "Opening your demo…" : "🚀 Open the demo account"}
            </button>
            <Link
              href="/member/register"
              className="rounded-full border-2 border-primary px-8 py-3.5 font-bold text-primary transition hover:bg-primary hover:text-white"
            >
              Create your own account
            </Link>
          </div>
          {error && <p className="mt-4 rounded-xl bg-secondary/10 p-3 text-sm font-semibold text-secondary">{error}</p>}
          <p className="mt-4 text-sm text-ink/50">
            Demo credentials: <code className="rounded bg-white px-2 py-0.5 font-mono text-xs">demo@coreremedy.org</code> /{" "}
            <code className="rounded bg-white px-2 py-0.5 font-mono text-xs">demo12345</code>
          </p>
        </div>
      </section>

      {/* The 2-minute walkthrough */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              The 2-minute tour
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary">
              From sign-in to saved goal in four steps
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {journey.map((s) => (
              <div key={s.n} className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
                <p className="font-mono text-sm font-medium text-secondary">{s.n}</p>
                <h3 className="mt-3 font-display text-lg font-bold text-primary">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{s.text}</p>
                <Link href={s.action.href} className="mt-4 font-bold text-accent hover:underline">
                  {s.action.label} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The seven tools */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              One hub, seven roots
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary">
              Seven real tools you can test right now
            </h2>
            <p className="mt-3 text-ink/60">
              After signing in, open any tool from your hub. Here is what each one does and how to try it.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {toolCards.map((t) => (
              <div key={t.slug} className="rounded-2xl border border-ink/10 bg-mist p-6">
                <span className="text-2xl">{t.icon}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-primary">{t.name} root</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{t.how}</p>
                <Link href={`/member/${t.slug}`} className="mt-4 inline-block font-bold text-accent hover:underline">
                  Try it →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honesty */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl bg-primary p-8 text-white sm:p-10">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              Built on honesty
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold">
              We tell you exactly what each tool can and cannot do.
            </h2>
            <ul className="mt-6 space-y-3">
              {honestyNotes.map((h) => (
                <li key={h} className="flex items-start gap-3 text-paper/90">
                  <span className="mt-0.5 text-secondary">✓</span>
                  {h}
                </li>
              ))}
            </ul>
            <Link
              href="/how-it-works"
              className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-bold text-primary transition hover:opacity-90"
            >
              Read how it works
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
