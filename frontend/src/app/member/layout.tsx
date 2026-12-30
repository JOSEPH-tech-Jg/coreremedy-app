"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";

const tools = [
  { href: "/member", label: "Overview", icon: "◈", exact: true },
  { href: "/member/assessment", label: "Resilience check", icon: "✧" },
  { href: "/member/finance", label: "Finance", icon: "◆" },
  { href: "/member/health", label: "Health", icon: "✚" },
  { href: "/member/time", label: "Time", icon: "◔" },
  { href: "/member/skill", label: "Skill", icon: "❖" },
  { href: "/member/truth", label: "Truth", icon: "◎" },
  { href: "/member/link", label: "Link", icon: "✦" },
  { href: "/member/community", label: "Community", icon: "☖" },
  { href: "/member/providers", label: "Providers", icon: "◆" },
  { href: "/member/safety", label: "Safety", icon: "⬡" },
  { href: "/member/settings", label: "Settings", icon: "⚙" },
];

// These routes are their own screens (no member shell) and must not be gated.
const AUTH_ROUTES = ["/member/login", "/member/register", "/member/verify", "/member/reset-password"];

export default function MemberShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout, loading } = useAuth();

  const isAuthRoute = AUTH_ROUTES.includes(pathname);

  if (isAuthRoute) {
    return <>{children}</>;
  }

  const initials = (user?.full_name ?? "?")
    .split(" ")
    .map((p) => p[0])
    .filter((c) => /[A-Za-z]/.test(c ?? ""))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (loading) {
    return (
      <div className="hub flex min-h-[100vh] items-center justify-center">
        <p className="font-display tracking-widest text-gold">Entering your universe…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="hub flex min-h-[100vh] items-center justify-center px-4">
        <div className="hub-card w-full max-w-md p-10 text-center">
          <p className="hub-eyebrow">Members only</p>
          <h1 className="mt-3 font-display text-3xl font-bold">Sign in to continue</h1>
          <p className="hub-muted mt-2">This private space is for COREREMEDY members.</p>
          <Link href="/member/login" className="hub-btn-gold mt-8 w-full">
            Member sign in
          </Link>
        </div>
      </div>
    );
  }

  if (!user.email_verified) {
    return (
      <div className="hub flex min-h-[100vh] items-center justify-center px-4">
        <div className="hub-card w-full max-w-md p-10 text-center">
          <p className="hub-eyebrow">Unverified account</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-gold-light">Check your email</h1>
          <p className="hub-muted mt-2">
            Before you can use the member universe, enter the 6-digit code we sent to{" "}
            <strong className="text-gold-light">{user.email}</strong>.
          </p>
          <Link
            href={`/member/verify?email=${encodeURIComponent(user.email)}`}
            className="hub-btn-gold mt-8 w-full"
          >
            Enter the verification code
          </Link>
          <button
            onClick={logout}
            className="hub-btn-ghost mt-3 w-full"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hub">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="flex items-center justify-between gap-4 pb-8">
          <div>
            <p className="hub-eyebrow">COREREMEDY · Private Member Universe</p>
            <h1 className="mt-1 font-display text-2xl font-bold text-gold-light">
              Welcome back, <span className="hub-gold-text">{user.full_name.split(" ")[0]}</span>
            </h1>
          </div>
          <span className="hub-chip">Member since inception</span>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar */}
          <aside className="w-full shrink-0 lg:w-60">
            <div className="hub-sidebar">
              <div className="flex items-center gap-3 border-b border-white/10 px-2 pb-4">
                <span className="hub-avatar">{initials}</span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-gold-light">{user.full_name}</p>
                  <p className="truncate text-xs text-white/45">{user.email}</p>
                </div>
              </div>
              <nav className="mt-4 space-y-1">
                {tools.map((t) => {
                  const active = t.exact ? pathname === t.href : pathname.startsWith(t.href);
                  return (
                    <Link
                      key={t.href}
                      href={t.href}
                      className={`hub-nav-item ${active ? "active" : ""}`}
                    >
                      <span className="w-4 text-center text-gold">{t.icon}</span>
                      <span>{t.label}</span>
                    </Link>
                  );
                })}
                <button
                  onClick={logout}
                  className="hub-nav-item text-white/40 hover:text-gold! hover:bg-gold/10!"
                >
                  <span className="w-4 text-center">↩</span>
                  <span>Sign out</span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Main */}
          <div className="min-w-0 flex-1">
            {/* Mobile nav */}
            <div className="mb-6 lg:hidden">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {tools.map((t) => {
                  const active = t.exact ? pathname === t.href : pathname.startsWith(t.href);
                  return (
                    <Link
                      key={t.href}
                      href={t.href}
                      className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                        active
                          ? "border-gold bg-gold/15 text-gold-light"
                          : "border-white/15 bg-white/5 text-white/70"
                      }`}
                    >
                      {t.label}
                    </Link>
                  );
                })}
              </div>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
