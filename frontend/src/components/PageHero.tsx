export default function PageHero({
  eyebrow,
  title,
  subtext,
}: {
  eyebrow: string;
  title: string;
  subtext: string;
}) {
  return (
    <section className="border-b border-ink/10 bg-mist">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
          {subtext}
        </p>
      </div>
    </section>
  );
}
