import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";

const steps = [
  {
    n: "01",
    title: "Tell us about your real life",
    text: "Not your credit score — your actual daily reality. Income bursts, health worries, trust gaps, time crunches.",
  },
  {
    n: "02",
    title: "We map to the roots",
    text: "Our engine connects your challenges to the seven core problems and finds where they share a single root.",
  },
  {
    n: "03",
    title: "Get your resilience plan",
    text: "A personal plan across health, money, truth, connection, time, skills, and safety — built from evidence.",
  },
  {
    n: "04",
    title: "Act, measure, learn",
    text: "Small steps, measurable outcomes. We publish what works and what doesn't — no cherry-picking.",
  },
];

const trustLayer = [
  {
    title: "Identity verification",
    text: "Progressive and optional — email, then phone, then ID, then biometrics only if you choose.",
  },
  {
    title: "Content curation",
    text: "Every piece of advice cites a source, is dated, and is reviewed by our research team.",
  },
  {
    title: "Community moderation",
    text: "Human + AI moderation with a clear, fair appeals process. No dark patterns.",
  },
  {
    title: "Transparent pricing",
    text: "Prices stated in plain language. No hidden fees. Never charge for essential safety info.",
  },
  {
    title: "Data sovereignty",
    text: "You own your data. Export it or delete it anytime. We never sell it.",
  },
  {
    title: "Independent audits",
    text: "A third party audits our claims and data practices every year.",
  },
];

const membership = [
  {
    plan: "Free",
    price: "$0",
    detail: "Forever",
    items: [
      "Health root core functions",
      "Truth root core functions",
      "Time root core functions",
      "Essential safety alerts",
    ],
    featured: false,
  },
  {
    plan: "Premium",
    price: "$3–8",
    detail: "per month",
    items: [
      "Everything in Free",
      "Personalized resilience plans",
      "Unlimited savings tools",
      "Advanced community access",
      "Priority support",
    ],
    featured: true,
  },
];

export default function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How It Works"
        title="One hub. Seven roots. Your life."
        subtext="A platform tour of how COREREMEDY turns the seven core problems into one trusted, integrated system."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
                <p className="font-mono text-sm font-medium text-secondary">{s.n}</p>
                <h3 className="mt-3 font-display text-lg font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              The trust layer
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary">
              Trust is the product
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trustLayer.map((t) => (
              <div key={t.title} className="rounded-2xl border border-ink/10 bg-mist p-6">
                <h3 className="font-display font-bold text-primary">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              Membership
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary">
              Free where it matters. Fair where it&apos;s premium.
            </h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
            {membership.map((m) => (
              <div
                key={m.plan}
                className={`rounded-3xl p-8 ${
                  m.featured
                    ? "bg-primary text-white shadow-xl"
                    : "border border-ink/10 bg-white"
                }`}
              >
                <p
                  className={`font-display text-sm font-bold uppercase tracking-wider ${
                    m.featured ? "text-secondary" : "text-secondary"
                  }`}
                >
                  {m.plan}
                </p>
                <p className="mt-3 font-display text-4xl font-bold">
                  {m.price}{" "}
                  <span className={`text-sm font-semibold ${m.featured ? "text-paper/70" : "text-ink/50"}`}>
                    {m.detail}
                  </span>
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {m.items.map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className={m.featured ? "text-secondary" : "text-primary"}>✓</span>
                      <span className={m.featured ? "text-paper/90" : "text-ink/80"}>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
