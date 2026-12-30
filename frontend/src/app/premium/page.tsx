import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Premium Membership",
  description:
    "A low-cost premium tier that funds free core value for everyone. Nothing essential is ever hidden behind a paywall.",
};

const premiumPerks = [
  {
    icon: "⚡",
    title: "Priority expert sessions",
    text: "Book faster, vetted sessions with the health, money, and skill experts you already trust.",
  },
  {
    icon: "📦",
    title: "Early access",
    text: "Try new tools and features before anyone else, and help shape them with your feedback.",
  },
  {
    icon: "🌙",
    title: "Offline tools",
    text: "Save your essential guides and checklists to use on 3G or when the network drops.",
  },
  {
    icon: "🛡️",
    title: "Extended protection",
    text: "A higher tier of the member protection fund if a vetted partner ever lets you down.",
  },
];

const freeForever = [
  "Resilience assessments",
  "Health symptom triage and warning signs",
  "Financial-basics planning",
  "Fact-checking with sources",
  "Peer circles and safety alerts",
  "Your data: export and delete anytime",
];

export default function Premium() {
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="Premium: join the mission."
        subtext="Premium pays for the free core value that everyone else gets. That's the whole point."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {premiumPerks.map((p) => (
              <div key={p.title} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
                <span className="text-3xl">{p.icon}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-primary">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-3xl bg-primary p-8 text-white sm:p-10">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                Free — forever
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold">
                We never paywall the essentials.
              </h2>
              <ul className="mt-6 space-y-3">
                {freeForever.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-paper/90">
                    <span className="mt-0.5 text-secondary">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border-2 border-secondary bg-white p-8 sm:p-10">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                Premium
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-primary">
                Low cost,<br />high purpose
              </p>
              <p className="mt-4 leading-relaxed text-ink/70">
                When you go premium, you&apos;re funding free access for people who
                need it most. Revenue also comes from vetted partners — never from
                hiding essential information.
              </p>
              <p className="mt-4 text-sm text-ink/60">
                Premium is coming soon with the pilot launch.{" "}
                <a href="/member/register" className="font-bold text-accent hover:underline">
                  Create a free account
                </a>{" "}
                to get first access.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA
        headline="Ready to find the root?"
        subtext="Create your account and be among the first members when COREREMEDY launches in your city."
      />
    </>
  );
}
