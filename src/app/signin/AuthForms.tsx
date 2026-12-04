"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import Icon, { type IconName } from "@/components/Icon";
import { signInAction } from "./actions";
import { signUpAction } from "../signup/actions";

type Tab = "signin" | "signup";
// Labels only; the server re-checks the value and never grants extra permissions from it
const ACCOUNT_TYPES: { key: "buyer" | "agent" | "landlord"; title: string; body: string; icon: IconName }[] = [
  { key: "buyer", title: "Buyer & tenant", body: "Rent or buy", icon: "home" },
  { key: "agent", title: "Agent", body: "Licensed brokers", icon: "user" },
  { key: "landlord", title: "Landlord", body: "Property owners", icon: "doc" },
];

// Sign in / Create account card with tabs. Email + password only.
export default function AuthForms({ initialTab, next }: { initialTab: Tab; next: string }) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [inState, signIn, signingIn] = useActionState(signInAction, null);
  const [upState, signUp, signingUp] = useActionState(signUpAction, null);
  const [accountType, setAccountType] = useState<(typeof ACCOUNT_TYPES)[number]["key"]>("buyer");
  const [showPw, setShowPw] = useState(false);

  const isUp = tab === "signup";
  const error = isUp ? upState?.error : inState?.error;
  const pending = isUp ? signingUp : signingIn;

  return (
    <>
      {/* Tabs */}
      <div role="tablist" aria-label="Account" className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-sand/50 p-1">
        {([
          ["signin", "Sign in"],
          ["signup", "Create account"],
        ] as const).map(([k, label]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`rounded-md py-2.5 text-[14px] tracking-[0.04em] transition-colors ${
              tab === k ? "bg-bg font-semibold text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <h1 className="headline-md pt-8">{isUp ? "Create your Haven account" : "Access your secure portal"}</h1>
      <p className="pt-1 text-fg-muted">
        {isUp
          ? "Save residences, book inspections and list your property."
          : "Manage saved residences, inspections and your listings."}
      </p>

      <form action={isUp ? signUp : signIn} className="mt-6 space-y-5">
        <input type="hidden" name="next" value={next} />

        {isUp && (
          <fieldset>
            <legend className="eyebrow mb-2">Account type</legend>
            <input type="hidden" name="accountType" value={accountType} />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {ACCOUNT_TYPES.map((t) => {
                const on = accountType === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setAccountType(t.key)}
                    className={`relative flex items-center gap-3 rounded border p-3 text-left transition-colors sm:flex-col sm:items-start ${
                      on ? "border-brand bg-surface" : "border-border bg-bg hover:border-fg/40"
                    }`}
                  >
                    {on && <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-brand" />}
                    <span className={`flex h-9 w-9 items-center justify-center rounded ${on ? "bg-brand-soft text-brand" : "bg-sand"}`}>
                      <Icon name={t.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[14px] font-semibold tracking-[0.02em]">{t.title}</span>
                      <span className="block text-[12px] text-fg-muted">{t.body}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {isUp && (
          <label className="block">
            <span className="eyebrow mb-1 block">Full name</span>
            <input name="name" className="input" autoComplete="name" required />
          </label>
        )}

        <label className="block">
          <span className="eyebrow mb-1 block">Email</span>
          <input name="email" type="email" className="input" autoComplete="email" required placeholder="you@example.com" />
        </label>

        <label className="block">
          <span className="mb-1 flex items-baseline justify-between">
            <span className="eyebrow">Password</span>
            {!isUp && (
              <Link href="/#contact" className="text-[12px] font-semibold tracking-[0.04em] text-brand hover:underline">
                Forgot password?
              </Link>
            )}
          </span>
          <span className="relative block">
            <input
              name="password"
              type={showPw ? "text" : "password"}
              className="input pr-12"
              autoComplete={isUp ? "new-password" : "current-password"}
              minLength={isUp ? 6 : undefined}
              required
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              aria-label={showPw ? "Hide password" : "Show password"}
              aria-pressed={showPw}
              className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-fg-muted hover:text-fg"
            >
              <EyeIcon open={showPw} />
            </button>
          </span>
          {isUp && <span className="pt-1 text-[11px] text-fg-subtle">At least 6 characters.</span>}
        </label>

        {error && (
          <p role="alert" className="rounded border border-error/30 bg-error/5 px-3 py-2 text-[13px] text-error">{error}</p>
        )}

        <button type="submit" disabled={pending} className="btn btn-primary w-full !py-3.5 text-[15px] disabled:opacity-50">
          {pending ? (isUp ? "Creating account…" : "Signing in…") : isUp ? "Create account" : "Sign in to Haven"}
          {!pending && <Icon name="arrow" className="h-4 w-4" />}
        </button>

        <p className="flex items-center justify-center gap-2 text-[12px] tracking-[0.04em] text-fg-muted">
          <Icon name="shield" className="h-4 w-4" />
          Encrypted connection · passwords are never stored in plain text
        </p>
      </form>

      {!isUp && (
        <p className="pt-4 text-center text-[12px] text-fg-subtle">
          Forgotten your password? Our team can reset it for you.
        </p>
      )}
    </>
  );
}

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {!open && <path d="M4 4l16 16" />}
    </svg>
  );
}
