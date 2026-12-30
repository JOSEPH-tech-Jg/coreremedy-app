import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";

const values = [
  {
    name: "Root-First",
    meaning: "Solve causes, not symptoms.",
    behavior: "Every product maps to a root-cause analysis.",
  },
  {
    name: "Evidence-Based",
    meaning: "Decisions driven by data and research.",
    behavior: "All interventions have measurable KPIs.",
  },
  {
    name: "Radical Accessibility",
    meaning: "Reach the most excluded first.",
    behavior: "Design for the lowest-tech user, not the highest.",
  },
  {
    name: "Trust Above All",
    meaning: "Integrity is the product.",
    behavior: "Transparent pricing, honest claims, accountable governance.",
  },
  {
    name: "Human Dignity",
    meaning: "Users are partners, not customers.",
    behavior: "Co-design with the communities served.",
  },
  {
    name: "Sustainability",
    meaning: "Solutions outlast funding.",
    behavior: "A revenue model built into every service.",
  },
  {
    name: "Speed to Impact",
    meaning: "Move from insight to action fast.",
    behavior: "90-day sprint cycles.",
  },
];

export default function Mission() {
  return (
    <>
      <PageHero
        eyebrow="Our Mission"
        title="A world where no person's life is derailed by a problem that could have been solved at its core."
        subtext="We identify the seven most important daily human problems and deliver integrated, accessible, evidence-based solutions — from health to finance to opportunity — through one trusted platform."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold text-primary">
                The core insight
              </h2>
              <p className="mt-4 leading-relaxed text-ink/70">
                Every human being faces a small set of deep problems: health,
                money, information, connection, time, skills, and safety. We
                have been taught to solve them one at a time, alone, with
                single-purpose apps. This is not a lack of will. It is a lack of
                a system.
              </p>
              <p className="mt-4 leading-relaxed text-ink/70">
                These seven problems are not independent. They are the roots of
                a single tree. Financial instability creates health insecurity.
                Information overload creates decision fatigue. Isolation creates
                mental health decline. An organization that solves the{" "}
                <strong>root</strong> problems collapses the whole tree.
              </p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white p-8 shadow-sm">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                The Five Whys in practice
              </p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/80">
                <p><strong>Problem:</strong> A family cannot afford nutritious food this month.</p>
                <p><strong>Why?</strong> Their income is irregular.</p>
                <p><strong>Why?</strong> They rely on informal daily work with no stability.</p>
                <p><strong>Why?</strong> They have no savings buffer or financial planning.</p>
                <p><strong>Why?</strong> They never had access to financial literacy or micro-savings tools.</p>
                <p><strong>Why?</strong> Financial services are designed for the employed and the wealthy, not for them.</p>
                <p className="rounded-xl bg-primary/10 p-3 font-bold text-primary">
                  Root cause: a systemic gap between the design of financial
                  products and the reality of informal workers&apos; lives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              Our values
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary">
              Seven values. One promise.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.name}
                className="rounded-2xl border border-ink/10 bg-mist p-6"
              >
                <h3 className="font-display text-lg font-bold text-primary">{v.name}</h3>
                <p className="mt-1 text-sm font-semibold text-secondary">{v.meaning}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{v.behavior}</p>
              </div>
            ))}
            <div className="flex items-center justify-center rounded-2xl bg-primary p-6 text-center">
              <p className="font-display text-lg font-bold leading-snug text-white">
                Trust is the product. Everything else is in service of it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        headline="Join the people solving the roots"
        subtext="Be a member, a partner, or a founding voice. The roots are deep — so is the opportunity."
      />
    </>
  );
}
