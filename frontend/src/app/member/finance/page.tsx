"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useApiFetch } from "@/lib/useApiFetch";

type Goal = {
  id: number;
  name: string;
  target_amount: number;
  current_amount: number;
  monthly_target: number;
};

export default function FinanceTool() {
  const { api } = useAuth();
  const { data: goals, refetch } = useApiFetch<Goal[]>("/api/v1/finance/goals", api);
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [monthly, setMonthly] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    const res = await api("/api/v1/finance/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        target_amount: Number(target) || 0,
        current_amount: 0,
        monthly_target: Number(monthly) || 0,
      }),
    });
    if (res.ok) {
      setName("");
      setTarget("");
      setMonthly("");
      refetch();
      setMsg({ ok: true, text: "Goal created. Build it one small deposit at a time." });
    } else {
      setMsg({ ok: false, text: "Could not create goal." });
    }
  }

  async function deposit(id: number) {
    const res = await api(`/api/v1/finance/goals/${id}/deposit`, { method: "POST" });
    if (res.ok) {
      refetch();
      setMsg({ ok: true, text: "Deposit recorded. Consistency beats size." });
    }
  }

  async function remove(id: number) {
    await api(`/api/v1/finance/goals/${id}`, { method: "DELETE" });
    refetch();
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Root 01 · Finance</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Finance root</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          Money tools built for irregular income. Set a goal, choose a small monthly deposit, and let
          micro-savings do the work.
        </p>
      </div>

      <form onSubmit={create} className="hub-card grid gap-4 p-6 sm:grid-cols-3">
        <div>
          <label className="hub-label">Goal name</label>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Emergency fund" className="hub-input" />
        </div>
        <div>
          <label className="hub-label">Target ($)</label>
          <input type="number" min="0" required value={target} onChange={(e) => setTarget(e.target.value)} placeholder="300" className="hub-input" />
        </div>
        <div>
          <label className="hub-label">Monthly deposit ($)</label>
          <input type="number" min="0" required value={monthly} onChange={(e) => setMonthly(e.target.value)} placeholder="20" className="hub-input" />
        </div>
        <div className="sm:col-span-3">
          <button type="submit" className="hub-btn-gold w-full sm:w-auto">
            Create goal
          </button>
        </div>
      </form>

      {msg && (
        <p className={`hub-alert ${msg.ok ? "hub-alert-success" : "hub-alert-danger"}`}>{msg.text}</p>
      )}

      <div className="space-y-4">
        {(!goals || goals.length === 0) && (
          <p className="hub-card p-8 text-center hub-muted">
            No goals yet. Start with a small one — even $10 a month changes everything.
          </p>
        )}
        {goals?.map((g) => {
          const pct = g.target_amount > 0 ? Math.min(100, (g.current_amount / g.target_amount) * 100) : 0;
          return (
            <div key={g.id} className="hub-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold text-gold-light">{g.name}</p>
                  <p className="hub-muted text-sm">
                    ${g.current_amount.toFixed(0)} of ${g.target_amount.toFixed(0)} · ${g.monthly_target.toFixed(0)}/month
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => deposit(g.id)}
                    className="hub-btn-gold px-5! py-2! text-sm!"
                  >
                    Record a deposit
                  </button>
                  <button
                    onClick={() => remove(g.id)}
                    className="hub-btn-ghost px-5! py-2! text-sm!"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="hub-progress-track mt-4">
                <div className="hub-progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
