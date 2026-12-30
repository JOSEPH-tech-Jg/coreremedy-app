import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Link from "next/link";

const posts = [
  {
    slug: "emergency-funds",
    category: "Finance Root",
    title: "Why an emergency fund matters more than you think",
    excerpt:
      "A small buffer turns a crisis into a bad week. Here's how the numbers actually work — and how to build one on irregular income.",
    date: "Jul 2026",
    readTime: "4 min",
  },
  {
    slug: "how-we-check-a-claim",
    category: "Trust Evidence",
    title: "How we check a health claim",
    excerpt:
      "Every piece of advice at COREREMEDY cites a dated, reviewed source. This is exactly how that process works.",
    date: "Jun 2026",
    readTime: "3 min",
  },
  {
    slug: "maria-first-200",
    category: "Member Story",
    title: "Maria saved her first $200",
    excerpt:
      "A market trader, a savings jar, and the power of a plan designed for income that comes in bursts.",
    date: "May 2026",
    readTime: "5 min",
  },
  {
    slug: "five-minute-money-check",
    category: "Action Guide",
    title: "Your 5-minute money check-in",
    excerpt:
      "A simple weekly ritual that tells you exactly where your money stands — without opening a spreadsheet.",
    date: "Apr 2026",
    readTime: "2 min",
  },
];

export default function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Blog & Resources"
        title="Ideas that grow from the roots."
        subtext="Plain-language guides, member stories, and transparent looks at how we work. Every article ends with one action you can take."
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href="/blog"
                className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-secondary">{p.category}</p>
                  <p className="text-xs text-ink/40">
                    {p.date} · {p.readTime}
                  </p>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-primary group-hover:underline">
                  {p.title}
                </h2>
                <p className="mt-3 flex-1 leading-relaxed text-ink/70">{p.excerpt}</p>
                <span className="mt-5 text-sm font-bold text-accent">
                  Read article →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        headline="Want one useful idea a month?"
        subtext="Create your account and get our plain-language guides — no spam, ever."
        primaryHref="/member/register"
        primaryLabel="Create free account"
        secondaryHref="/how-it-works"
        secondaryLabel="See how it works"
      />
    </>
  );
}
