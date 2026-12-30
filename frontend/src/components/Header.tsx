"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { roots } from "@/lib/roots";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import LanguageToggle from "@/components/LanguageToggle";

const navLinks = [
  { href: "/mission", key: "nav.mission" },
  { href: "/roots", key: "nav.roots" },
  { href: "/how-it-works", key: "nav.how" },
  { href: "/demo", key: "nav.demo" },
  { href: "/evidence", key: "nav.evidence" },
  { href: "/premium", key: "nav.premium" },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [rootsOpen, setRootsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const isMemberArea = pathname.startsWith("/member");

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="COREREMEDY"
            width={195}
            height={92}
            className="h-11 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-ink/80 transition hover:text-primary"
            >
              {t(l.key)}
            </Link>
          ))}
          <div className="relative">
            <button
              onClick={() => setRootsOpen((v) => !v)}
              className="flex items-center gap-1 text-sm font-semibold text-ink/80 transition hover:text-primary"
              aria-expanded={rootsOpen}
            >
              Seven Roots
              <span className="text-xs">▾</span>
            </button>
            {rootsOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-ink/10 bg-white p-2 shadow-lg">
                {roots.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/roots/${r.slug}`}
                    onClick={() => setRootsOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-ink/80 transition hover:bg-primary/5 hover:text-primary"
                  >
                    {r.icon} {r.name} Root
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          {user ? (
            <>
              <Link
                href={isMemberArea ? "/member" : "/member"}
                className="text-sm font-bold text-accent transition hover:underline"
              >
                {user.full_name}
              </Link>
              <Link
                href="/member"
                className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white transition hover:bg-primary-dark"
              >
                {t("auth.myhub")}
              </Link>
            </>
          ) : (
            <Link
              href="/member/login"
              className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white transition hover:bg-primary-dark"
            >
              {t("auth.signin")}
            </Link>
          )}
        </div>

        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`h-0.5 w-6 bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
        <div className="lg:hidden">
          <LanguageToggle />
        </div>
      </div>

      {open && (
        <nav className="border-t border-ink/10 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 font-semibold text-ink/80 hover:bg-primary/5"
              >
                {t(l.key)}
              </Link>
            ))}
            <p className="px-3 pt-3 text-xs font-bold uppercase tracking-wide text-ink/40">
              Seven Roots
            </p>
            {roots.map((r) => (
              <Link
                key={r.slug}
                href={`/roots/${r.slug}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 font-medium text-ink/80 hover:bg-primary/5"
              >
                {r.icon} {r.name} Root
              </Link>
            ))}
            {user ? (
              <>
                <Link
                  href="/member"
                  onClick={() => setOpen(false)}
                  className="mt-3 rounded-full bg-primary px-5 py-2.5 text-center font-bold text-white"
                >
                  {t("auth.myhub")}
                </Link>
                <button
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className="mt-2 rounded-full border border-ink/20 px-5 py-2.5 text-center font-bold text-ink/70"
                >
                  {t("auth.signout")}
                </button>
              </>
            ) : (
              <Link
                href="/member/login"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-full bg-primary px-5 py-2.5 text-center font-bold text-white"
              >
                {t("auth.signin")}
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
