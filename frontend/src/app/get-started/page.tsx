import RegisterForm from "@/components/RegisterForm";
import CTA from "@/components/CTA";

export default function GetStarted() {
  return (
    <>
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                Get Started
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
                Start free today.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">
                Register free in one minute with your email and a password, and every tool opens up
                immediately.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  ["Free", "Health, truth & time roots, forever"],
                  ["$0", "essential safety alerts always free"],
                  ["1 update", "per month, that's all"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-ink/10 bg-white p-5 text-center">
                    <p className="font-display text-xl font-bold text-primary">{k}</p>
                    <p className="mt-1 text-xs text-ink/60">{v}</p>
                  </div>
                ))}
              </div>
            </div>
            <RegisterForm />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-bold text-primary">
            What happens after you register
          </h2>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
            {[
              ["1", "Create your account", "Sign up with your email and a password — takes less than a minute."],
              ["2", "You're in", "You land straight in your member hub. No waiting on emails."],
              ["3", "Every tool opens up", "Your resilience check, all seven roots, and your personal plan are ready."],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-2xl border border-ink/10 bg-white p-6 text-center shadow-sm">
                <p className="font-mono text-lg font-medium text-secondary">{n}</p>
                <h3 className="mt-2 font-display font-bold text-primary">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        headline="Already registered?"
        subtext="Sign in and pick up right where you left off."
        primaryHref="/member/login"
        primaryLabel="Member sign in"
        secondaryHref="/how-it-works"
        secondaryLabel="See how it works"
      />
    </>
  );
}
