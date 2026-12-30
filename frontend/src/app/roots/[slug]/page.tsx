import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { roots, getRoot } from "@/lib/roots";
import CTA from "@/components/CTA";

export function generateStaticParams() {
  return roots.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const root = getRoot(slug);
  return {
    title: root ? `${root.name} Root` : "Seven Roots",
    description: root?.short,
  };
}

export default async function RootPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const root = getRoot(slug);
  if (!root) notFound();

  return (
    <>
      <section className="border-b border-ink/10 bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Link
            href="/roots"
            className="text-sm font-bold text-accent transition hover:underline"
          >
            ← All seven roots
          </Link>
          <div className="mt-6 flex items-start gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-4xl">
              {root.icon}
            </span>
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                Root module
              </p>
              <h1 className="mt-1 font-display text-4xl font-bold text-primary sm:text-5xl">
                {root.name} Root
              </h1>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-lg font-semibold text-ink/80">
            {root.promise}
          </p>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">
            {root.description}
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-primary">
            What&apos;s inside
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {root.features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-lg font-bold text-primary">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl border border-ink/10 bg-mist p-8 sm:p-10">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              How this root works
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink/80">
              The {root.name} root follows the same rhythm as every other root:
              verify the problem with real people, build the smallest evidence-based
              intervention, measure the outcome, and publish what we learn —
              including what we got wrong.
            </p>
            <Link
              href="/how-it-works"
              className="mt-6 inline-block font-bold text-accent transition hover:underline"
            >
              See how every root connects →
            </Link>
          </div>
        </div>
      </section>

      <CTA
        headline={`The ${root.name} root is one of seven`}
        subtext="Create your account and get your personal resilience plan today."
      />
    </>
  );
}
