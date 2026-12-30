"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useAuth } from "@/lib/auth";

function VerifyEmailInner() {
  const params = useSearchParams();
  const initialEmail = params.get("email") ?? "";
  const { user, verifyCode, api } = useAuth();
  const [email, setEmail] = useState(initialEmail || user?.email || "");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);
    try {
      await verifyCode(email, code);
      setMessage("Your email is verified. You're free to use the app.");
      setCode("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    setError("");
    setMessage("");
    setResending(true);
    try {
      const res = await api("/api/v1/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail ?? "Could not resend the code.");
      setMessage(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not resend the code.");
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="hub-auth">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/40 bg-gold/10 shadow-[0_0_40px_-8px_rgba(212,175,55,0.5)]">
            <Image src="/logo-icon.png" alt="COREREMEDY" width={40} height={40} />
          </div>
          <p className="hub-eyebrow">Verify your email</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-gold-light">One last step</h1>
          <p className="hub-muted mt-1 text-sm">
            We sent a 6-digit code to your inbox. Enter it below to unlock your member universe.
          </p>
        </div>

        <div className="hub-card p-8">
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label htmlFor="email" className="hub-label">Email</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="hub-input"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="code" className="hub-label">Verification code</label>
              <input
                id="code"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className="hub-input text-center font-mono text-2xl tracking-[0.4em]"
                placeholder="000000"
                autoComplete="one-time-code"
              />
              <p className="hub-muted mt-1 text-xs">The code is valid for 15 minutes.</p>
            </div>

            {error && <p className="hub-alert hub-alert-danger">{error}</p>}
            {message && (
              <>
                <p className="hub-alert hub-alert-success">{message}</p>
                <Link href="/member" className="hub-btn-gold mt-2 w-full">
                  Enter your universe
                </Link>
              </>
            )}

            <button type="submit" disabled={busy} className="hub-btn-gold w-full">
              {busy ? "Verifying…" : "Verify email"}
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center gap-2">
            <button
              onClick={handleResend}
              disabled={resending}
              className="text-sm font-bold text-gold-light hover:underline disabled:opacity-60"
            >
              {resending ? "Sending…" : "Resend the code"}
            </button>
            <p className="hub-muted text-xs">In development, the code is printed in the API server console.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="hub min-h-screen" />}>
      <VerifyEmailInner />
    </Suspense>
  );
}
