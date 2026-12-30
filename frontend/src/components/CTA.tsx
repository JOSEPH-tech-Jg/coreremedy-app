import Link from "next/link";

export default function CTA({
  primaryHref = "/member/register",
  primaryLabel = "Create free account",
  secondaryHref = "/how-it-works",
  secondaryLabel = "See how it works",
  headline = "Ready to find the root?",
  subtext = "Register free in one minute. Verify your email once and the member universe opens up.",
}: {
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  headline?: string;
  subtext?: string;
}) {
  return (
    <section className="bg-primary-dark py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          {headline}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-paper/80">{subtext}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={primaryHref}
            className="rounded-full bg-secondary px-8 py-3 font-bold text-white transition hover:bg-secondary-light"
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="rounded-full border-2 border-paper/40 px-8 py-3 font-bold text-white transition hover:border-secondary hover:text-secondary"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
