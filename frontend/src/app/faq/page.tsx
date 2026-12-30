import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import CTA from "@/components/CTA";

const faqs = [
  {
    q: "What exactly is COREREMEDY?",
    a: "COREREMEDY is one trusted platform that solves the seven most important daily human problems — health, money, truth, connection, time, skills, and safety — by treating their root causes instead of their symptoms.",
  },
  {
    q: "Is it really free?",
    a: "Yes. Access to core value is free or near-free, forever. Revenue comes from vetted partners and a low-cost premium tier — never from gating essential health, safety, or financial-basics information.",
  },
  {
    q: "Is this a diagnosis tool?",
    a: "No. Our symptom checker clearly states what it can and cannot tell you, and it is never a diagnosis. It helps you understand what's going on and when to see a real provider — then connects you to vetted ones.",
  },
  {
    q: "Who owns my data?",
    a: "You do. You can export or delete your data anytime. We never sell it, and our practices are audited independently every year.",
  },
  {
    q: "Why seven roots instead of one app per problem?",
    a: "Because the problems are connected. Financial instability creates health insecurity; information overload creates decision fatigue; isolation creates mental-health decline. Solve the roots together and the whole tree changes.",
  },
  {
    q: "How do you keep partners trustworthy?",
    a: "Every partner is vetted against our quality and pricing standards, re-audited regularly, and can be de-listed quickly. A member protection fund and public impact reports keep us accountable.",
  },
  {
    q: "When will it launch?",
    a: "You can register and use the member tools today. Just create an account, verify your email with the code we send you, and every root opens up immediately.",
  },
];

export default function Faq() {
  return (
    <>
      <PageHero
        eyebrow="Support"
        title="Frequently asked questions"
        subtext="Plain answers to the questions we hear most. Can't find yours? Ask us directly."
      />

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <FaqAccordion items={faqs} />
          <p className="mt-8 text-center text-ink/60">
            Still curious?{" "}
            <a href="/contact" className="font-bold text-accent hover:underline">
              Contact us
            </a>
          </p>
        </div>
      </section>

      <CTA />
    </>
  );
}
