import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The plain-language terms for using COREREMEDY. Fair, honest, and written for humans.",
};

const sections = [
  {
    title: "What this is",
    body: [
      "These terms are a simple agreement between you and COREREMEDY. By using the service you agree to treat others and the platform fairly.",
    ],
  },
  {
    title: "A tool, not a professional",
    body: [
      "COREREMEDY provides education, organization, connection, and triage tools. It is not a doctor, a lawyer, or a financial advisor.",
      "Our symptom checker helps you sort urgency and see a provider — it never diagnoses. Our fact-checker points you to vetted sources — it never guarantees a claim is true. Our financial tools help you plan — they never invest your money.",
      "If anything we offer seems to contradict a real professional, trust the professional.",
    ],
  },
  {
    title: "Your account",
    body: [
      "You are responsible for keeping your password safe. Your account is for you.",
      "You may delete your account and all your data at any time from member settings.",
    ],
  },
  {
    title: "Using the platform responsibly",
    body: [
      "Don't use COREREMEDY to mislead, spam, harass, or harm other people.",
      "Don't try to bypass our safety measures or scrape personal data from other members.",
      "Peer circles are spaces of mutual respect. We will act against members who break trust.",
    ],
  },
  {
    title: "Costs",
    body: [
      "Core value — health, safety, financial basics, and trusted information — is free or near-free, forever.",
      "A low-cost premium tier and vetted partner services fund the mission. Nothing essential is hidden behind a paywall.",
    ],
  },
  {
    title: "Partners",
    body: [
      "We vet partners against quality and pricing standards and re-audit them regularly. We can de-list them quickly if they let members down.",
      "When you engage a partner directly, that relationship is between you and them. We stay accountable by publishing impact and complaint reports.",
    ],
  },
  {
    title: "Your data",
    body: [
      "You own your data. Our Privacy Policy explains what we collect and your export and deletion rights. By using the service, you agree to the Privacy Policy.",
    ],
  },
  {
    title: "Limits of liability",
    body: [
      "We work hard to keep COREREMEDY reliable and accurate, but we can't guarantee perfection. To the fullest extent allowed by law, we are not liable for decisions you make based on our educational tools.",
    ],
  },
  {
    title: "Changes",
    body: [
      "If these terms change in a way that affects your rights, we'll tell you clearly in advance. Continued use after changes means you accept them.",
    ],
  },
];

export default function Terms() {
  return (
    <>
      <PageHero
        eyebrow="Fair and honest"
        title="Terms of service"
        subtext="Written for humans first. If a lawyer had to read it, so can you."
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
            Questions about these terms?{" "}
            <a href="/contact" className="font-bold text-accent hover:underline">
              Contact us
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
