import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";

const roles = [
  {
    title: "Head of Content & Research",
    dept: "Evidence",
    desc: "Lead the editorial standard that makes every claim citable. You own the trust layer's content spine.",
    status: "Hiring",
  },
  {
    title: "Community Lead",
    dept: "People",
    desc: "Run moderated peer circles, train moderators, and make members feel like owners, not users.",
    status: "Hiring",
  },
  {
    title: "Full-Stack Engineer",
    dept: "Product",
    desc: "Build across Next.js, FastAPI, and PostgreSQL. Mobile-first, offline-first, radically accessible.",
    status: "Hiring",
  },
  {
    title: "Growth Lead",
    dept: "Growth",
    desc: "Acquisition, partnerships, and the trust-building campaigns that define our public voice.",
    status: "Hiring",
  },
];

const principles = [
  "No one behind — every feature must work on a low-end phone on 3G.",
  "Say it plain — no jargon, no acronyms without explanation, no legalese.",
  "Publish failures — every error acknowledged publicly within 72 hours.",
];

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do the most useful work of your life."
        subtext="We're a lean founding team solving the seven most important daily problems. If you care about the roots, we want to talk."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {roles.map((r) => (
              <div key={r.title} className="flex flex-col rounded-2xl border border-ink/10 bg-white p-8 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-secondary">{r.dept}</p>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    {r.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-primary">{r.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-ink/70">{r.desc}</p>
                <a
                  href="mailto:careers@coreremedy.org"
                  className="mt-6 inline-block font-bold text-accent transition hover:underline"
                >
                  Apply →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-primary">
              How we work
            </h2>
          </div>
          <ul className="mx-auto mt-8 max-w-2xl space-y-4">
            {principles.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-2xl bg-mist p-5">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-white">
                  ✓
                </span>
                <p className="leading-relaxed text-ink/80">{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA
        headline="Your work here matters"
        subtext="Don't see your role? Tell us what you build, research, or lead."
      />
    </>
  );
}
