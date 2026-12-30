import Link from "next/link";
import type { Root } from "@/lib/roots";

const accentClasses: Record<string, string> = {
  primary: "bg-primary text-white",
  secondary: "bg-secondary text-white",
  accent: "bg-accent text-white",
};

export default function RootCard({ root }: { root: Root }) {
  return (
    <Link
      href={`/roots/${root.slug}`}
      className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <span
        className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${accentClasses[root.accent]}`}
      >
        {root.icon}
      </span>
      <h3 className="mt-4 font-display text-xl font-bold text-primary">
        {root.name} Root
      </h3>
      <p className="mt-1 text-sm font-semibold text-ink/60">{root.promise}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
        {root.short}
      </p>
      <span className="mt-4 text-sm font-bold text-accent transition group-hover:underline">
        Explore the {root.name} Root →
      </span>
    </Link>
  );
}
