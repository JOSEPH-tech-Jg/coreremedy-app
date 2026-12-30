"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { useApiFetch } from "@/lib/useApiFetch";

type Session = { id: number; minutes: number; label: string; completed_at: string };

const PRESETS = [15, 25, 50];

export default function TimeTool() {
  const { api } = useAuth();
  const { data: sessions, refetch } = useApiFetch<Session[]>("/api/v1/time/sessions", api);
  const { data: weeklyData } = useApiFetch<{ weekly_minutes: number }>("/api/v1/time/weekly-total", api);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [label, setLabel] = useState("Focus block");

  const weekly = weeklyData?.weekly_minutes ?? 0;

  const complete = useCallback(
    async (usedMinutes: number) => {
      const res = await api("/api/v1/time/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ minutes: usedMinutes, label }),
      });
      if (res.ok) {
        setSeconds(25 * 60);
        refetch();
      }
    },
    [api, label, refetch]
  );

  useEffect(() => {
    if (!running) return;
    const startedAt = Date.now();
    const durationMs = seconds * 1000;
    const id = setInterval(() => {
      const remaining = Math.max(0, durationMs - (Date.now() - startedAt));
      setSeconds(Math.round(remaining / 1000));
      if (remaining === 0) {
        clearInterval(id);
        setRunning(false);
        complete(Math.max(1, Math.round(durationMs / 60000)));
      }
    }, 250);
    return () => clearInterval(id);
  }, [running, seconds, complete]);

  function setPreset(mins: number) {
    setSeconds(mins * 60);
    setRunning(false);
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Root 03 · Time</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-gold-light">Time root</h1>
        <p className="hub-muted mt-2 max-w-2xl">
          A simple focus timer. Protect your attention, log your sessions, and watch your focused
          minutes build up week to week.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="hub-card p-8 text-center">
          <p className="font-display text-7xl font-bold text-gold-light">
            <span className="hub-gold-text">{mm}</span>:<span className="hub-gold-text">{ss}</span>
          </p>
          <div className="mt-6 flex justify-center gap-2">
            {PRESETS.map((m) => (
              <button
                key={m}
                onClick={() => setPreset(m)}
                className="rounded-full border border-gold/30 px-4 py-2 text-sm font-bold text-gold-light/80 transition hover:border-gold hover:text-gold-light"
              >
                {m}m
              </button>
            ))}
          </div>
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="What are you focusing on?"
            className="hub-input mt-5"
          />
          <button
            onClick={() => setRunning((r) => !r)}
            className="hub-btn-gold mt-4 w-full"
          >
            {running ? "Pause" : "Start focus"}
          </button>
        </div>

        <div className="hub-card p-6">
          <p className="hub-eyebrow">This week</p>
          <p className="hub-stat-num mt-1 text-4xl">{weekly} min</p>
          <p className="hub-muted text-sm">focused so far this week</p>
          <hr className="hub-rule my-6" />
          <p className="font-display font-bold text-gold-light">Recent sessions</p>
          <ul className="mt-3 space-y-2">
            {(!sessions || sessions.length === 0) && (
              <li className="hub-muted text-sm">No sessions yet. Start your first one.</li>
            )}
            {sessions?.map((s) => (
              <li key={s.id} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2 text-sm">
                <span className="font-semibold text-white/85">{s.label}</span>
                <span className="hub-muted">{s.minutes} min</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
