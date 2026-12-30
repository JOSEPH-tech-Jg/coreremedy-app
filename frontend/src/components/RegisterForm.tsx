"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export default function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    if (password.length < 8) {
      setStatus("error");
      setMessage("Password must be at least 8 characters.");
      return;
    }
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, full_name: name }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push("/member");
        return;
      }
      setStatus("error");
      setMessage(data.detail ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage(
        "Could not reach the server. Please make sure the API is running (cd backend && uvicorn app.main:app --reload)."
      );
    }
  }

  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
      <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
        Create your account
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-primary">
        Register and start today
      </h2>
      <p className="mt-2 text-sm text-ink/70">
        No paywalls for essential information. Create your account and every tool opens up.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-semibold text-ink/80">
            Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-ink/20 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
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
            placeholder="you@example.com"
            className="w-full rounded-xl border border-ink/20 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-semibold text-ink/80">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="8+ characters"
            className="w-full rounded-xl border border-ink/20 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-xl bg-primary px-6 py-3 font-bold text-white transition hover:bg-primary-dark disabled:opacity-60"
        >
          {status === "loading" ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-4 text-center text-xs text-ink/50">
        Your email stays private. No spam — only the tools you asked for.
      </p>

      {status === "error" && (
        <p className="mt-4 rounded-xl bg-secondary/10 p-3 text-sm font-semibold text-secondary">
          {message}
        </p>
      )}
    </div>
  );
}
