import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";

const metrics = [
  ["Problem severity rating", ">7/10", "from 200 problem interviews"],
  ["Weekly willingness to use", ">40%", "of pilot members"],
  ["Net Promoter Score", ">50", "target at 12 months"],
  ["Self-reported outcome gain", ">30%", "within one quarter"],
  ["Monthly churn", "<8%", "target retention"],
];

const reporting = [
  {
    title: "Baseline research",
    text: "Before we build anything, we run 200 structured interviews and a 50-person diary study to verify the seven core problems are real, frequent, and painful.",
  },
  {
    title: "The 90-day loop",
    text: "Every quarter we pick one root, ship the smallest viable intervention to a test group, measure outcomes against controls, and publish the result.",
  },
  {
    title: "Quarterly impact reports",
    text: "We publish what we shipped, what we measured, what we learned — including failures — and what we'll do differently. Raw numbers, no cherry-picking.",
  },
  {
    title: "Independent audits",
    text: "A third party audits our claims and data practices every year. Our trust layer is the product, and the product is audited.",
  },
];

export default function Evidence() {
  return (
    <>
      <PageHero
        eyebrow="Evidence & Impact"
        title="We measure what we claim."
        subtext="Every intervention has a metric. Every metric is published. Trust isn't promised at COREREMEDY — it's demonstrated."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {metrics.map(([label, value, note]) => (
              <div key={label} className="rounded-2xl border border-ink/10 bg-white p-6 text-center shadow-sm">
                <p className="font-display text-2xl font-bold text-primary">{value}</p>
                <p className="mt-2 text-sm font-bold text-ink/70">{label}</p>
                <p className="mt-1 text-xs text-ink/50">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              How we prove things
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary">
              Evidence is a process, not a slogan
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {reporting.map((r) => (
              <div key={r.title} className="rounded-2xl border border-ink/10 bg-mist p-8">
                <h3 className="font-display text-xl font-bold text-primary">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl bg-primary p-8 text-white sm:p-12">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              The north star
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Verified improvements in member resilience, per quarter.
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-paper/80">
              Resilience is the ability to absorb a shock — health, financial,
              or personal — without being derailed. That&apos;s the only number
              that ultimately matters, and it&apos;s the one we&apos;re
              accountable for.
            </p>
          </div>
        </div>
      </section>

      <CTA
        headline="Watch the numbers, not the promises"
        subtext="Create your account and read our first baseline research when it ships."
      />
    </>
  );
}
