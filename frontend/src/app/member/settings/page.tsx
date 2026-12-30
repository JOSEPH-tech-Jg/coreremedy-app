"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/lib/auth";

export default function SettingsPage() {
  const { user, api, logout } = useAuth();
  const router = useRouter();
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // 2FA state
  const [totpSecret, setTotpSecret] = useState("");
  const [totpUri, setTotpUri] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [totpBusy, setTotpBusy] = useState(false);

  async function handleSetup() {
    setTotpBusy(true);
    setError("");
    try {
      const res = await api("/api/v1/auth/totp/setup", { method: "POST" });
      if (!res.ok) throw new Error("Setup failed");
      const d = await res.json();
      setTotpSecret(d.secret);
      setTotpUri(d.uri);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Setup failed");
    } finally {
      setTotpBusy(false);
    }
  }

  async function handleEnable() {
    setTotpBusy(true);
    setError("");
    setMessage("");
    try {
      const res = await api("/api/v1/auth/totp/enable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: totpCode }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.detail ?? "Enable failed");
      }
      const d = await res.json();
      setMessage(d.message ?? "Two-factor authentication enabled.");
      setTotpSecret("");
      setTotpUri("");
      setTotpCode("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enable failed");
    } finally {
      setTotpBusy(false);
    }
  }

  async function handleDisable() {
    setTotpBusy(true);
    setError("");
    setMessage("");
    try {
      const res = await api("/api/v1/auth/totp/disable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: totpCode }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.detail ?? "Disable failed");
      }
      const d = await res.json();
      setMessage(d.message ?? "Two-factor authentication disabled.");
      setTotpCode("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Disable failed");
    } finally {
      setTotpBusy(false);
    }
  }

  async function handleErasure() {
    setDeleting(true);
    setError("");
    try {
      const res = await api("/api/v1/account/erasure-request", { method: "POST" });
      if (!res.ok) throw new Error("Request failed");
      const d = await res.json();
      setMessage(d.message ?? "Erasure request submitted.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setDeleting(false);
    }
  }

  async function handleExport() {
    setExporting(true);
    setError("");
    try {
      const res = await api("/api/v1/account/export");
      if (!res.ok) throw new Error("Export failed");
      const data = await res.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `coreremedy-data-${user?.email ?? "export"}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setMessage("Your data has been downloaded.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setExporting(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    setError("");
    try {
      const res = await api("/api/v1/account", { method: "DELETE" });
      if (!res.ok) throw new Error("Deletion failed");
      logout();
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Deletion failed");
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="hub-eyebrow">Settings</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-gold-light">Settings</h1>
        <p className="hub-muted mt-1 text-sm">
          Your data belongs to you. Export it or erase it — anytime.
        </p>
      </div>

      {message && <p className="hub-alert hub-alert-success">{message}</p>}
      {error && <p className="hub-alert hub-alert-danger">{error}</p>}

      <section className="hub-card p-6">
        <h2 className="font-display text-lg font-bold text-gold-light">Account</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
            <dt className="font-semibold text-white/50">Name</dt>
            <dd className="text-white/85">{user?.full_name}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
            <dt className="font-semibold text-white/50">Email</dt>
            <dd className="text-white/85">{user?.email}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
            <dt className="font-semibold text-white/50">Email verified</dt>
            <dd className="text-gold-light">{user?.email_verified ? "Yes" : "No"}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold text-white/50">Membership</dt>
            <dd className="text-gold-light">{user?.is_member ? "Active" : "Not started"}</dd>
          </div>
        </dl>
      </section>

      <section className="hub-card p-6">
        <h2 className="font-display text-lg font-bold text-gold-light">Export your data</h2>
        <p className="hub-muted mt-2 text-sm">
          Download a JSON file with everything we hold about you — assessments,
          goals, sessions, fact-checks, and memberships.
        </p>
        <button
          onClick={handleExport}
          disabled={exporting}
          className="hub-btn-gold mt-4 text-sm!"
        >
          {exporting ? "Preparing…" : "Download my data"}
        </button>
      </section>

      <section className="hub-card p-6">
        <h2 className="font-display text-lg font-bold text-gold-light">Two-factor authentication</h2>
        <p className="hub-muted mt-2 text-sm">
          Add an extra layer of protection with an authenticator app like Google Authenticator or Authy.
        </p>

        {user?.totp_enabled ? (
          <>
            <p className="hub-alert hub-alert-success mt-4">Two-factor authentication is on.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value)}
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit code to disable"
                className="hub-input"
                aria-label="TOTP code"
              />
              <button
                onClick={handleDisable}
                disabled={totpBusy || totpCode.length !== 6}
                className="hub-btn-ghost text-sm! disabled:cursor-not-allowed disabled:opacity-40"
              >
                {totpBusy ? "Working…" : "Disable 2FA"}
              </button>
            </div>
          </>
        ) : !totpSecret ? (
          <button
            onClick={handleSetup}
            disabled={totpBusy}
            className="hub-btn-gold mt-4 text-sm!"
          >
            {totpBusy ? "Preparing…" : "Set up 2FA"}
          </button>
        ) : (
          <div className="mt-4 rounded-xl border border-gold/30 bg-gold/5 p-4">
            <p className="text-sm text-white/85">
              Scan this QR code with your authenticator app, or enter the secret manually:
            </p>
            <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
              {totpUri.startsWith("otpauth://") && (
                // Render a QR without an extra dependency via the authenticator's manual entry.
                <div className="flex h-40 w-40 items-center justify-center rounded-xl border border-gold/30 bg-white/5">
                  <a
                    href={totpUri}
                    className="text-center text-xs text-gold-light underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open authenticator<br />app →
                  </a>
                </div>
              )}
              <div>
                <p className="text-xs uppercase tracking-widest text-white/50">Manual secret</p>
                <code className="mt-1 block break-all font-mono text-sm text-gold-light">{totpSecret}</code>
              </div>
            </div>
            <p className="mt-3 text-xs text-white/50">
              Enter a code from your app to finish enabling 2FA.
            </p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value)}
                inputMode="numeric"
                maxLength={6}
                placeholder="6-digit code"
                className="hub-input"
                aria-label="TOTP code to verify"
              />
              <button
                onClick={handleEnable}
                disabled={totpBusy || totpCode.length !== 6}
                className="hub-btn-gold text-sm! disabled:cursor-not-allowed disabled:opacity-40"
              >
                {totpBusy ? "Verifying…" : "Verify & enable"}
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="hub-card border-gold/40 bg-gold/5 p-6">
        <h2 className="font-display text-lg font-bold text-gold-light">Request full erasure (GDPR)</h2>
        <p className="hub-muted mt-2 text-sm">
          Ask us to erase all personal data we hold about you. We&apos;ll confirm and complete the erasure
          within 30 days. This is separate from the immediate delete below.
        </p>
        <button
          onClick={handleErasure}
          disabled={deleting}
          className="hub-btn-ghost mt-4 text-sm!"
        >
          {deleting ? "Submitting…" : "Request erasure"}
        </button>
      </section>

      <section className="hub-card border-gold/40 bg-gold/5 p-6">
        <h2 className="font-display text-lg font-bold text-gold-light">Delete your account</h2>
        <p className="hub-muted mt-2 text-sm">
          This permanently erases your account and all your personal data. There
          is no undo. Type <strong>DELETE</strong> to confirm.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            className="hub-input"
            placeholder="Type DELETE to confirm"
            aria-label="Confirmation text"
          />
          <button
            onClick={handleDelete}
            disabled={deleting || confirmText !== "DELETE"}
            className="hub-btn-gold mt-4 text-sm! disabled:cursor-not-allowed disabled:opacity-40"
          >
            {deleting ? "Deleting…" : "Delete my account"}
          </button>
        </div>
      </section>
    </div>
  );
}
