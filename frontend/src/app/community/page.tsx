import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";

const stories = [
  {
    name: "Maria K.",
    role: "Market trader, pilot city",
    quote:
      "I saved my first $200. Nobody gave it to me — COREREMEDY taught me how to keep it.",
    root: "Finance Root",
  },
  {
    name: "David O.",
    role: "Gig driver",
    quote:
      "For the first time, health advice I read actually made sense — and it told me when to see a real doctor.",
    root: "Health Root",
  },
  {
    name: "Amina S.",
    role: "Student",
    quote:
      "I thought I was alone with my money stress. My peer circle changed that in one month.",
    root: "Link Root",
  },
];

const council = [
  "Members elect the Member Council — real decision power, not a suggestion box.",
  "The Ethics Committee reviews every product and partnership against our values.",
  "Transparency reports are published quarterly: revenue, data requests, and failures.",
];

export default function Community() {
  return (
    <>
      <PageHero
        eyebrow="Community"
        title="You are not the customer. You are the co-founder."
        subtext="COREREMEDY is member-owned. We co-design with the communities we serve — and the members hold real power."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              Member stories
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-primary">
              The roots, in their own words
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {stories.map((s) => (
              <div key={s.name} className="flex flex-col rounded-2xl border border-ink/10 bg-white p-8 shadow-sm">
                <p className="text-4xl">“</p>
                <p className="flex-1 leading-relaxed text-ink/80">{s.quote}</p>
                <div className="mt-6 border-t border-ink/10 pt-4">
                  <p className="font-display font-bold text-primary">{s.name}</p>
                  <p className="text-sm text-ink/50">{s.role}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-secondary">
                    {s.root}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                Governance
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-primary">
                Power sits with members
              </h2>
              <ul className="mt-8 space-y-4">
                {council.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-white">
                      ✓
                    </span>
                    <p className="leading-relaxed text-ink/80">{c}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-mist p-8">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                Peer support circles
              </p>
              <p className="mt-4 leading-relaxed text-ink/70">
                Our community spaces are structured, moderated circles by life
                stage and need — not open forums. Every circle has trained
                moderators, mental-health first aid resources, and a clear
                appeals process.
              </p>
              <p className="mt-4 leading-relaxed text-ink/70">
                Because connection should be safe before it is anything else.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        headline="Your story could be next"
        subtext="Create your account and help shape what COREREMEDY builds — from day one."
      />
    </>
  );
}
