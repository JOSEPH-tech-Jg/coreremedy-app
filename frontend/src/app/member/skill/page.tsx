"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useApiFetch } from "@/lib/useApiFetch";

type Skill = { id: number; skill: string; progress: number; target: number };

export default function SkillTool() {
  const { api } = useAuth();
  const { data: skills, refetch } = useApiFetch<Skill[]>("/api/v1/skill/goals", api);
  const [skillName, setSkillName] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    const res = await api("/api/v1/skill/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill: skillName }),
    });
    if (res.ok) {
      setSkillName("");
      refetch();
      setMsg({ ok: true, text: "Skill added. Break it into small steps and update as you go." });
    } else {
      setMsg({ ok: false, text: "Could not add skill." });
    }
  }

  async function bump(id: number, delta: number, current: number) {
    const next = Math.max(0, Math.min(100, current + delta));
    const res = await api(`/api/v1/skill/goals/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ progress: next }),
    });
    if (res.ok) refetch();
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Root 04 · Skill</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Skill root</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          Track the skills that unlock opportunity. Keep it honest — small, consistent progress
          compounds faster than big bursts.
        </p>
      </div>

      <form onSubmit={add} className="hub-card flex flex-col gap-3 p-6 sm:flex-row">
        <input
          required
          value={skillName}
          onChange={(e) => setSkillName(e.target.value)}
          placeholder="e.g. Bookkeeping, Digital marketing, Plumbing"
          className="hub-input flex-1"
        />
        <button type="submit" className="hub-btn-gold shrink-0">
          Add skill
        </button>
      </form>

      {msg && (
        <p className={`hub-alert ${msg.ok ? "hub-alert-success" : "hub-alert-danger"}`}>{msg.text}</p>
      )}

      <div className="space-y-4">
        {skills?.length === 0 && (
          <p className="hub-card p-8 text-center hub-muted">
            No skills yet. Add one skill you want to grow this month.
          </p>
        )}
        {skills?.map((s) => (
          <div key={s.id} className="hub-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-lg font-bold text-gold-light">{s.skill}</p>
              <p className="font-display text-xl font-bold">
                <span className="hub-gold-text">{s.progress}%</span>
              </p>
            </div>
            <div className="hub-progress-track mt-3">
              <div className="hub-progress-fill" style={{ width: `${s.progress}%` }} />
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => bump(s.id, 10, s.progress)}
                className="hub-btn-gold px-5! py-2! text-sm!"
              >
                +10% progress
              </button>
              <button
                onClick={() => bump(s.id, -10, s.progress)}
                className="hub-btn-ghost px-5! py-2! text-sm!"
              >
                -10%
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
