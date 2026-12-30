import PageHero from "@/components/PageHero";
import RootCard from "@/components/RootCard";
import CTA from "@/components/CTA";
import { roots } from "@/lib/roots";

export default function RootsOverview() {
  return (
    <>
      <PageHero
        eyebrow="What We Solve"
        title="Seven roots. One tree."
        subtext="Every product, service, and partnership at COREREMEDY traces back to one of the seven core human problems. Solve the roots — the whole tree changes."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {roots.map((r) => (
              <RootCard key={r.slug} root={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl bg-primary p-8 text-white sm:p-12">
            <h2 className="font-display text-3xl font-bold">
              Not seven apps. One platform.
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-paper/80">
              COREREMEDY shares a single identity, data spine, and trust layer
              across all seven roots. Your health plan knows about your money
              stress. Your savings tool connects to your skill course. The roots
              grow together — because that is how life actually works.
            </p>
          </div>
        </div>
      </section>

      <CTA
        headline="Find your root"
        subtext="Explore the seven roots and see which ones are quietly shaping your daily life."
      />
    </>
  );
}
