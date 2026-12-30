"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setBusy(true);
    try {
      await register(email, password, fullName);
      router.push("/member");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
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
          <p className="hub-eyebrow">Enter the universe</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-gold-light">Create your account</h1>
          <p className="hub-muted mt-1 text-sm">
            One identity. One trust layer. Seven roots. Free to join.
          </p>
        </div>

        <div className="hub-card p-8">
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="name" className="hub-label">Full name</label>
              <input id="name" type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="hub-input" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="hub-label">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="hub-input" placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="password" className="hub-label">Password</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="hub-input" placeholder="8+ characters" />
            </div>
            {error && <p className="hub-alert hub-alert-danger">{error}</p>}
            <button type="submit" disabled={busy} className="hub-btn-gold w-full">
              {busy ? "Creating account…" : "Create account"}
            </button>
          </form>
          <p className="hub-muted mt-6 text-center text-sm">
            Already have an account?{" "}
            <Link href="/member/login" className="font-bold text-gold-light hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
