import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How COREREMEDY handles your data. You own it. We never sell it. Export or delete anytime.",
};

const sections = [
  {
    title: "The short version",
    body: [
      "Your data belongs to you. COREREMEDY stores only what is needed to run your account, your progress, and your connections.",
      "We do not sell your data. We do not run ad trackers. We do not share your health, money, or personal information with anyone without your explicit choice.",
    ],
  },
  {
    title: "What we collect",
    body: [
      "Account basics: name, email, password (hashed), and your member status.",
      "What you create: resilience assessments, savings goals, focus sessions, skill goals, fact-checks, peer-circle memberships, and feedback you submit.",
      "Technical basics: date of registration. We do not collect location, browsing history, or device fingerprints.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "To run the tools you asked for, to show your progress on your dashboard, and to connect you to circles and alerts you choose.",
      "To send you important account emails, such as password resets. We only email you for things that matter.",
    ],
  },
  {
    title: "What we never do",
    body: [
      "We never sell, rent, or trade your personal data.",
      "We never use your health or financial information for advertising.",
      "We never 'optimize' your feed. If it's in your feed, it was placed there to help you, not to sell to you.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Export: download everything we hold about you in one request from your member settings.",
      "Delete: erase your account and all related data permanently from the same place.",
      "Correct: update your name or email at any time.",
      "Object: tell us if you'd like us to stop using your data for anything. We'll comply.",
    ],
  },
  {
    title: "Security",
    body: [
      "Passwords are hashed, never stored in plain text. Connections use encrypted transport.",
      "We run independent privacy and security reviews, and publish the results so you can check our work.",
    ],
  },
  {
    title: "Children",
    body: [
      "COREREMEDY is not directed at children under 13. We do not knowingly collect their data.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "If this policy ever changes in a way that affects you, we'll tell you clearly before it takes effect — never buried in fine print.",
    ],
  },
];

export default function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Your data, your rules"
        title="Privacy policy"
        subtext="Plain-language promises about your data — made to be read, not skipped."
      />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="rounded-xl bg-primary/5 p-4 text-sm font-semibold text-primary">
            Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
          </p>
          <div className="mt-8 space-y-10">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-display text-xl font-bold text-ink">{s.title}</h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-ink/70">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-ink/60">
            Questions about your data?{" "}
            <a href="/contact" className="font-bold text-accent hover:underline">
              Contact us
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
