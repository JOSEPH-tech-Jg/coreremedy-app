import Link from "next/link";
import Image from "next/image";
import { roots } from "@/lib/roots";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/mission", label: "Our Mission" },
      { href: "/roots", label: "What We Solve" },
      { href: "/how-it-works", label: "How It Works" },
      { href: "/evidence", label: "Evidence & Impact" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/community", label: "Community" },
      { href: "/partners", label: "Partners" },
      { href: "/premium", label: "Premium" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-paper">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <Image
                src="/logo-icon.png"
                alt="COREREMEDY icon"
                width={63}
                height={88}
                className="h-11 w-auto"
              />
              <span className="font-display text-lg font-bold text-white">
                CORE<span className="text-secondary">&amp;</span>REMEDY
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/80">
              We find the root. We plant the remedy. One trusted platform for
              the seven most important daily human problems — health, money,
              truth, connection, time, skills, and safety.
            </p>
            <div className="mt-4 flex gap-3">
              {["X", "LinkedIn", "Instagram", "YouTube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="rounded-full border border-paper/30 px-3 py-1 text-xs font-semibold text-paper/80 transition hover:border-secondary hover:text-secondary"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-paper/80 transition hover:text-secondary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              Seven Roots
            </p>
            <ul className="mt-4 space-y-2">
              {roots.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/roots/${r.slug}`}
                    className="text-sm text-paper/80 transition hover:text-secondary"
                  >
                    {r.icon} {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-paper/15 pt-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} COREREMEDY. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="transition hover:text-secondary">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:text-secondary">
              Terms
            </Link>
            <Link href="/contact" className="transition hover:text-secondary">
              Transparency
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
