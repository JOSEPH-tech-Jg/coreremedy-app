"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const me = await login(email, password);
      if (!me.email_verified) {
        router.push(`/member/verify?email=${encodeURIComponent(email)}`);
      } else {
        router.push("/member");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setBusy(false);
    }
  }

  async function demoSignIn() {
    setBusy(true);
    setError("");
    try {
      const me = await login("demo@coreremedy.org", "demo12345");
      if (!me.email_verified) {
        router.push("/member/verify?email=demo@coreremedy.org");
      } else {
        router.push("/member");
      }
    } catch {
      setError("Demo sign-in failed. Make sure the API is running and seeded.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="hub-auth">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/40 bg-gold/10 shadow-[0_0_40px_-8px_rgba(212,175,55,0.5)]">
            <Image src="/logo-icon.png" alt="COREREMEDY" width={40} height={40} />
          </div>
          <p className="hub-eyebrow">Private member universe</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-gold-light">Welcome back</h1>
          <p className="hub-muted mt-1 text-sm">
            Sign in to continue your journey across the seven roots.
          </p>
        </div>

        <div className="hub-card p-8">
          <button
            type="button"
            onClick={demoSignIn}
            disabled={busy}
            className="hub-btn-gold w-full"
          >
            ✦ Try the demo account — one click
          </button>
          <p className="hub-muted mt-2 text-center text-xs">
            A pre-filled account with sample goals, focus sessions, skills, and more — so you can test
            every tool right now.
          </p>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-xs font-semibold uppercase tracking-wide text-white/40">or sign in</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="hub-label">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="hub-input" placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="password" className="hub-label">Password</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="hub-input" placeholder="••••••••" />
            </div>
            {error && <p className="hub-alert hub-alert-danger">{error}</p>}
            <button type="submit" disabled={busy} className="hub-btn-gold w-full">
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <p className="hub-muted mt-6 text-center text-sm">
            New member?{" "}
            <Link href="/member/register" className="font-bold text-gold-light hover:underline">
              Create an account
            </Link>
          </p>
          <p className="hub-muted mt-2 text-center text-sm">
            Forgot your password?{" "}
            <Link href="/member/reset-password" className="font-bold text-gold-light hover:underline">
              Reset it
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
