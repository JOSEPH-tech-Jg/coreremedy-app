"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";

type CheckResult = {
  level: string;
  advice: string;
  disclaimer: string;
};

const levelAlert: Record<string, string> = {
  urgent: "hub-alert-danger",
  soon: "hub-alert",
  selfcare: "hub-alert-success",
  unknown: "hub-alert",
};

const levelLabel: Record<string, string> = {
  urgent: "Seek care now",
  soon: "See a provider soon",
  selfcare: "Self-care likely",
  unknown: "Not matched",
};

export default function HealthTool() {
  const { api } = useAuth();
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);
  const [busy, setBusy] = useState(false);

  async function check(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await api("/api/v1/health/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms }),
      });
      if (res.ok) setResult(await res.json());
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Root 02 · Health</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Health root</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          A plain-language, honest symptom checker. It tells you what to do next — and clearly states
          what it cannot do. It is <strong>never a diagnosis</strong>.
        </p>
      </div>

      <form onSubmit={check} className="hub-card p-6">
        <label className="hub-label">
          Describe your symptoms in a sentence or two
        </label>
        <textarea
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          rows={3}
          required
          placeholder="e.g. I have a fever and a sore throat"
          className="hub-input"
        />
        <button
          type="submit"
          disabled={busy}
          className="hub-btn-gold mt-4"
        >
          {busy ? "Checking…" : "Check symptoms"}
        </button>
      </form>

      {result && (
        <div className={`hub-alert ${levelAlert[result.level] ?? "hub-alert"} block`}>
          <p className="font-display text-lg font-bold text-gold-light">{levelLabel[result.level]}</p>
          <p className="hub-muted mt-2 leading-relaxed">{result.advice}</p>
          <p className="mt-3 text-xs opacity-70">{result.disclaimer}</p>
        </div>
      )}

      <div className="hub-card p-6">
        <p className="font-display font-bold text-gold-light">When to take this seriously</p>
        <p className="hub-muted mt-2 text-sm leading-relaxed">
          Chest pain, difficulty breathing, severe bleeding, or loss of consciousness are emergencies.
          Do not wait for an online check — call your local emergency number now.
        </p>
      </div>
    </div>
  );
}
