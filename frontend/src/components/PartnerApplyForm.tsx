"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const inputClass =
  "w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export default function PartnerApplyForm() {
  const [form, setForm] = useState({
    organization: "",
    contact_name: "",
    email: "",
    phone: "",
    org_type: "",
    interest: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/partners/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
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
    <form onSubmit={handleSubmit} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8">
      <h3 className="font-display text-xl font-bold text-primary">Apply to partner</h3>
      <p className="mt-1 text-sm text-ink/60">
        Tell us about your organization. We vet every partner before they join.
      </p>
      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="organization" className="mb-1 block text-sm font-semibold text-ink/80">
            Organization
          </label>
          <input id="organization" type="text" required value={form.organization} onChange={update("organization")} className={inputClass} placeholder="Organization name" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact_name" className="mb-1 block text-sm font-semibold text-ink/80">
              Contact name
            </label>
            <input id="contact_name" type="text" required value={form.contact_name} onChange={update("contact_name")} className={inputClass} placeholder="Full name" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-semibold text-ink/80">
              Email
            </label>
            <input id="email" type="email" required value={form.email} onChange={update("email")} className={inputClass} placeholder="you@organization.org" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-ink/80">
              Phone (optional)
            </label>
            <input id="phone" type="tel" value={form.phone} onChange={update("phone")} className={inputClass} placeholder="+254 7xx xxx xxx" />
          </div>
          <div>
            <label htmlFor="org_type" className="mb-1 block text-sm font-semibold text-ink/80">
              Organization type
            </label>
            <select id="org_type" value={form.org_type} onChange={update("org_type")} className={inputClass}>
              <option value="">Select a type</option>
              <option value="health">Health & care provider</option>
              <option value="finance">Financial services</option>
              <option value="education">Education & employer</option>
              <option value="government">Government & NGO</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="interest" className="mb-1 block text-sm font-semibold text-ink/80">
            What interests you?
          </label>
          <textarea id="interest" rows={4} value={form.interest} onChange={update("interest")} className={inputClass} placeholder="How would you like to work with COREREMEDY?" />
        </div>
        {error && <p className="rounded-xl bg-secondary/10 p-3 text-sm font-semibold text-secondary">{error}</p>}
        {message && <p className="rounded-xl bg-primary/10 p-3 text-sm font-semibold text-primary">{message}</p>}
        <button type="submit" disabled={busy} className="w-full rounded-full bg-primary px-8 py-3 font-bold text-white transition hover:bg-primary-dark disabled:opacity-60">
          {busy ? "Sending…" : "Submit application"}
        </button>
      </div>
    </form>
  );
}
