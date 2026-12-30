"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const inputClass =
  "w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

function ResetPasswordInner() {
  const params = useSearchParams();
  const token = params.get("token");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleRequest(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/request-reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail ?? "Something went wrong");
      setMessage(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, new_password: password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail ?? "Something went wrong");
      setMessage(data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-8 shadow-sm">
      <h1 className="font-display text-2xl font-bold text-primary">
        {token ? "Choose a new password" : "Reset your password"}
      </h1>
      <p className="mt-1 text-sm text-ink/60">
        {token
          ? "Set a strong new password for your account."
          : "Enter your email and we'll send you a reset link."}
      </p>

      {token ? (
        <form onSubmit={handleReset} className="mt-6 space-y-4">
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-semibold text-ink/80">
              New password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              placeholder="8+ characters"
            />
          </div>
          {error && <p className="rounded-xl bg-secondary/10 p-3 text-sm font-semibold text-secondary">{error}</p>}
          {message && <p className="rounded-xl bg-primary/10 p-3 text-sm font-semibold text-primary">{message}</p>}
          <button type="submit" disabled={busy} className="w-full rounded-xl bg-primary px-6 py-3 font-bold text-white transition hover:bg-primary-dark disabled:opacity-60">
            {busy ? "Saving…" : "Save new password"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleRequest} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold text-ink/80">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>
          {error && <p className="rounded-xl bg-secondary/10 p-3 text-sm font-semibold text-secondary">{error}</p>}
          {message && <p className="rounded-xl bg-primary/10 p-3 text-sm font-semibold text-primary">{message}</p>}
          <button type="submit" disabled={busy} className="w-full rounded-xl bg-primary px-6 py-3 font-bold text-white transition hover:bg-primary-dark disabled:opacity-60">
            {busy ? "Sending…" : "Send reset link"}
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-ink/60">
        Remembered it?{" "}
        <Link href="/member/login" className="font-bold text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <section className="bg-mist">
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
        <Suspense fallback={<p className="text-center text-sm text-ink/60">Loading…</p>}>
          <ResetPasswordInner />
        </Suspense>
      </div>
    </section>
  );
}
