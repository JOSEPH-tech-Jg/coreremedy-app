import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import PartnerApplyForm from "@/components/PartnerApplyForm";

const partnerTypes = [
  {
    name: "Health & care providers",
    text: "Reach verified members who already trust our health root. Vetting is rigorous; the referrals are quality.",
  },
  {
    name: "Financial services",
    text: "Micro-finance, insurance, and savings partners built for informal income — connected to members who need them.",
  },
  {
    name: "Education & employers",
    text: "Course providers, mentors, and vetted employers looking for skilled, motivated talent.",
  },
  {
    name: "Governments & NGOs",
    text: "Digital delivery of basic services with measurable outcomes and full transparency.",
  },
];

const flywheel = [
  "Partners provide value to members",
  "Members benefit and build trust",
  "The platform routes verified members to partners",
  "Partners pay for quality leads",
  "Revenue funds free core value for everyone",
];

export default function Partners() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Grow with the platform people trust."
        subtext="COREREMEDY partners are vetted, accountable, and aligned with our values. The flywheel works because the trust is real."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {partnerTypes.map((p) => (
              <div key={p.name} className="rounded-2xl border border-ink/10 bg-white p-8 shadow-sm">
                <h3 className="font-display text-xl font-bold text-primary">{p.name}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="rounded-3xl bg-primary p-8 text-white sm:p-10">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                The partnership flywheel
              </p>
              <ol className="mt-6 space-y-4">
                {flywheel.map((f, i) => (
                  <li key={f} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="pt-0.5 text-paper/90">{f}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold text-primary">
                Why partners choose COREREMEDY
              </h2>
              <ul className="mt-6 space-y-4 text-ink/80">
                <li>Verified, high-intent members — not random clicks.</li>
                <li>Transparent pricing, no dark patterns, no surprises.</li>
                <li>Audited quality standards that protect your reputation too.</li>
                <li>An impact story your customers can actually verify.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-bold text-primary">
            Start the conversation
          </h2>
          <p className="mt-3 text-center text-ink/60">
            We&apos;ll review your application and reply within 5 business days.
          </p>
          <div className="mt-8">
            <PartnerApplyForm />
          </div>
        </div>
      </section>

      <CTA
        headline="Let's build trust together"
        subtext="Partner with COREREMEDY and grow with the platform people believe in."
      />
    </>
  );
}
