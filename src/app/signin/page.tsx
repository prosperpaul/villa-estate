import Image from "@/components/Photo";
import Link from "next/link";
import { redirect } from "next/navigation";
import Icon from "@/components/Icon";
import { getSession, isStudio } from "@/lib/auth";
import { safeNext } from "@/lib/safe-next";
import { listAgents } from "@/lib/agents-store";
import AuthForms from "./AuthForms";

export const metadata = { title: "Sign in, Haven Properties" };

type Props = { searchParams: Promise<{ next?: string; tab?: string }> };

export default async function SignInPage({ searchParams }: Props) {
  const agents = await listAgents();
  const { next: rawNext, tab } = await searchParams;
  // Only same-site paths are allowed as a destination (no open redirects)
  const next = safeNext(rawNext, "");

  // Already signed in? Go where it makes sense for this account
  const session = await getSession();
  if (session) redirect(next || (isStudio(session) ? "/admin" : "/residences"));

  const quote = agents[0];

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* ============ LEFT: brand panel (desktop) ============ */}
      <aside className="relative hidden overflow-hidden lg:block">
        <Image src="/haven/hero.jpg" alt="" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-fg/90 via-fg/45 to-fg/30" />
        {/* Adire diamond motif */}
        <svg aria-hidden viewBox="0 0 100 100" className="absolute right-10 top-8 h-36 w-36 text-bg/25" fill="none" stroke="currentColor" strokeWidth="0.6">
          <polygon points="50,2 98,50 50,98 2,50" />
          <polygon points="50,22 78,50 50,78 22,50" />
          <path d="M2 50h96M50 2v96" strokeDasharray="1.5 2" />
        </svg>

        <div className="relative flex h-full flex-col justify-between p-12 text-bg">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 rounded-full border border-bg/40 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.1em]">
              <span className="h-1.5 w-1.5 rounded-full bg-bg" /> Verified real estate
            </span>
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-bg/80">Lagos · Abuja</span>
          </div>

          <div>
            <h2 className="font-display text-[48px] leading-[56px] tracking-[-0.02em]">A sanctuary of verified Nigerian homes.</h2>
            <p className="max-w-xl pt-4 text-[17px] leading-7 text-bg/80">
              Every title checked before it&apos;s listed. No undisclosed fees. Direct contact with licensed partners.
            </p>

            <div className="mt-8 grid grid-cols-3 divide-x divide-bg/20 rounded-lg border border-bg/25 bg-fg/30">
              {[
                ["Title", "Checked before listing"],
                ["Escrow", "Protected payments"],
                ["₦0", "Hidden fees"],
              ].map(([big, small]) => (
                <div key={big} className="p-5">
                  <span className="block font-display text-[28px] leading-8">{big}</span>
                  <span className="block pt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-bg/70">{small}</span>
                </div>
              ))}
            </div>

            {quote?.letter && (
              <figure className="mt-8 flex gap-4 border-t border-bg/20 pt-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-bg/90 text-brand">
                  <Icon name="shield" className="h-5 w-5" />
                </span>
                <div>
                  <blockquote className="line-clamp-2 font-display text-[17px] italic leading-6 text-bg/90">“{quote.letter}”</blockquote>
                  <figcaption className="pt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-bg/70">
                    {quote.name} · {quote.role}
                  </figcaption>
                </div>
              </figure>
            )}
          </div>
        </div>
      </aside>

      {/* ============ RIGHT: forms ============ */}
      <main className="flex flex-col bg-bg px-5 py-8 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-6">
          <Link href="/" className="flex items-baseline gap-3">
            <span className="font-display text-[30px] leading-none">Haven.</span>
            <span className="hidden border-l border-border pl-3 text-[12px] font-semibold uppercase tracking-[0.1em] text-fg-muted sm:inline">
              Private client portal
            </span>
          </Link>
          <Link href="/residences" className="flex items-center gap-1.5 text-[13px] font-semibold tracking-[0.04em] text-brand hover:underline">
            <span aria-hidden>←</span> Back to listings
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[560px] flex-1 py-10">
          <AuthForms initialTab={tab === "signup" ? "signup" : "signin"} next={next} />
        </div>

        <p className="border-t border-border pt-6 text-[13px] leading-5 text-fg-muted">
          By continuing you agree to Haven Properties&apos; terms of use and privacy policy. Accounts may be
          checked as part of our anti-fraud procedures.
        </p>
      </main>
    </div>
  );
}
