import Link from "next/link";
import { roots } from "@/lib/roots";
import RootCard from "@/components/RootCard";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-secondary/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
              Root-cause solutions · Trusted · Member-owned
            </p>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Life&apos;s hardest problems have roots.{" "}
              <span className="text-secondary">We find them. We fix them.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
              One trusted platform for health, money, truth, and opportunity —
              built for real life, not for the lucky.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/member/register"
                className="rounded-full bg-primary px-8 py-3 text-center font-bold text-white transition hover:bg-primary-dark"
              >
                Start free today
              </Link>
              <Link
                href="/demo"
                className="rounded-full bg-secondary px-8 py-3 text-center font-bold text-white transition hover:opacity-90"
              >
                Try the live demo
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="rounded-3xl bg-primary p-8 text-white shadow-xl">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                The root of the problem
              </p>
              <p className="mt-4 font-display text-2xl font-bold leading-snug">
                &quot;The seven biggest daily problems are not seven problems.
                They are one problem with seven roots.&quot;
              </p>
              <p className="mt-4 text-sm text-paper/70">
                Solve the roots, and the whole tree changes.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {["1+ million", "7 roots", "1 login"].map((m) => (
                  <div key={m} className="rounded-xl bg-white/10 p-3 text-center">
                    <p className="font-display text-sm font-bold">{m}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-ink/10 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 text-sm font-bold uppercase tracking-wider text-ink/50 sm:px-6">
          <span>Independent</span>
          <span>Evidence-based</span>
          <span>Member-owned</span>
          <span>Plain language</span>
          <span>Data sovereignty</span>
        </div>
      </section>

      {/* Seven roots */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              What we solve
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary sm:text-4xl">
              The Seven Core Human Problems
            </h2>
            <p className="mt-4 text-ink/70">
              One platform. Seven roots. Every product traces back to a real
              root cause.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {roots.map((r) => (
              <RootCard key={r.slug} root={r} />
            ))}
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 p-6 text-center">
              <h3 className="font-display text-xl font-bold text-primary">
                One hub, not seven apps
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                One identity, one trust layer, one data spine. Your roots grow
                together.
              </p>
              <Link
                href="/roots"
                className="mt-4 text-sm font-bold text-accent transition hover:underline"
              >
                Explore all roots →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works preview */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                How it works
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-primary sm:text-4xl">
                Root-first. Evidence-based. In your hands.
              </h2>
              <p className="mt-4 leading-relaxed text-ink/70">
                We do not treat symptoms. Every tool, lesson, and partnership
                traces back to one of the seven core problems — verified with
                real people and measured with real outcomes.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  ["1", "Tell us about your daily life — not your credit score."],
                  ["2", "We map your challenges to their roots."],
                  ["3", "You get a personal resilience plan across health, money, truth, and more."],
                  ["4", "We measure outcomes and publish what we learn."],
                ].map(([n, t]) => (
                  <li key={n} className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-white">
                      {n}
                    </span>
                    <p className="pt-1.5 text-ink/80">{t}</p>
                  </li>
                ))}
              </ul>
              <Link
                href="/how-it-works"
                className="mt-8 inline-block font-bold text-accent transition hover:underline"
              >
                See the full platform tour →
              </Link>
            </div>
            <div className="rounded-3xl border border-ink/10 bg-mist p-8">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                The trust layer
              </p>
              <div className="mt-6 space-y-5">
                {[
                  ["Identity verification", "Progressive — email → phone → ID → optional biometrics."],
                  ["Cited content", "Every claim dated, sourced, and reviewed."],
                  ["Fair moderation", "Human + AI, with a clear appeals process."],
                  ["Data sovereignty", "Export or delete your data anytime. It's yours."],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-xl bg-white p-4 shadow-sm">
                    <p className="font-display font-bold text-primary">{title}</p>
                    <p className="mt-1 text-sm text-ink/70">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
