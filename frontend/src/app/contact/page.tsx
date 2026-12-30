"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch(`${API_URL}/api/v1/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setFeedback(data.message ?? "Thanks — we'll get back to you within 2 business days.");
      } else {
        setStatus("error");
        setFeedback(data.detail ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Could not reach the server. Please make sure the API is running (cd backend && uvicorn app.main:app --reload)."
      );
    }
  }

  const inputClass =
    "w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary">
              Contact
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Talk to a human.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">
              Questions, feedback, partnerships, or press — every message is
              read by a person. We reply within 2 business days.
            </p>
            <div className="mt-8 space-y-3">
              {[
                ["General", "hello@coreremedy.org"],
                ["Partners", "partners@coreremedy.org"],
                ["Careers", "careers@coreremedy.org"],
              ].map(([label, addr]) => (
                <div key={addr} className="flex items-center justify-between rounded-xl border border-ink/10 bg-white px-5 py-3">
                  <span className="text-sm font-bold text-ink/60">{label}</span>
                  <a href={`mailto:${addr}`} className="text-sm font-semibold text-accent hover:underline">
                    {addr}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
            <div>
              <label htmlFor="c-name" className="mb-1 block text-sm font-semibold text-ink/80">Name</label>
              <input id="c-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1 block text-sm font-semibold text-ink/80">Email</label>
              <input id="c-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputClass} />
            </div>
            <div>
              <label htmlFor="c-subject" className="mb-1 block text-sm font-semibold text-ink/80">Subject</label>
              <input id="c-subject" type="text" required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What's this about?" className={inputClass} />
            </div>
            <div>
              <label htmlFor="c-message" className="mb-1 block text-sm font-semibold text-ink/80">Message</label>
              <textarea id="c-message" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us everything…" className={inputClass} />
            </div>
            <button type="submit" disabled={status === "loading"} className="w-full rounded-xl bg-primary px-6 py-3 font-bold text-white transition hover:bg-primary-dark disabled:opacity-60">
              {status === "loading" ? "Sending…" : "Send message"}
            </button>
            {status === "success" && (
              <p className="rounded-xl bg-primary/10 p-3 text-sm font-semibold text-primary">✓ {feedback}</p>
            )}
            {status === "error" && (
              <p className="rounded-xl bg-secondary/10 p-3 text-sm font-semibold text-secondary">{feedback}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
