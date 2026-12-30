"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "coreremedy_consent";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    Promise.resolve(localStorage.getItem(KEY)).then((value) => {
      if (!value) setVisible(true);
    });
  }, []);

  function decide(choice: string) {
    localStorage.setItem(KEY, choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and data consent"
      className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-ink/10 bg-white p-5 shadow-xl sm:left-auto sm:max-w-md"
    >
      <p className="font-display text-sm font-bold text-primary">
        Your data, your rules
      </p>
      <p className="mt-1 text-sm leading-relaxed text-ink/70">
        We only store what makes COREREMEDY work — your account and progress.
        No ad tracking, no selling your data.{" "}
        <Link href="/privacy" className="font-semibold text-accent hover:underline">
          Read the Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => decide("accepted")}
          className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white transition hover:bg-primary-dark"
        >
          I&apos;m fine with that
        </button>
        <button
          onClick={() => decide("declined")}
          className="rounded-full border border-ink/20 px-5 py-2 text-sm font-bold text-ink/70 transition hover:border-primary"
        >
          Learn more
        </button>
      </div>
    </div>
  );
}
