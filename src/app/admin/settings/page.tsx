import AdminShell from "@/components/AdminShell";
import AdminToolbar from "@/components/admin/AdminToolbar";
import { getDb } from "@/lib/mongo";
import { OFFICES, WHATSAPP } from "@/lib/contact";

export const metadata = { title: "Settings, Admin" };

/**
 * Site status: live checks of the real configuration, plus where each
 * setting is changed. Nothing here is decorative or editable-but-unsaved.
 * Secret values are never shown, only whether they are set.
 */
export default async function SettingsPage() {
  let dbOk = false;
  try {
    await (await getDb()).command({ ping: 1 });
    dbOk = true;
  } catch {
    dbOk = false;
  }

  const env = (k: string) => (process.env[k] ?? "").trim();
  const checks = [
    {
      name: "Database (MongoDB)",
      ok: dbOk,
      detail: dbOk ? "Connected" : "Can't connect. Check MONGODB_URI and that the Atlas cluster isn't paused.",
    },
    {
      name: "Sign-in secret",
      ok: !!(env("AUTH_SECRET") || env("NEXTAUTH_SECRET")),
      detail: "AUTH_SECRET keeps people signed in securely.",
    },
    {
      name: "Staff invite code",
      ok: env("STUDIO_INVITE_CODE").length >= 12,
      detail: "STUDIO_INVITE_CODE (12+ characters). Without it, staff sign-up is switched off.",
    },
    {
      name: "WhatsApp number",
      ok: WHATSAPP !== "2348000000000",
      detail: `+${WHATSAPP}, used by the footer's WhatsApp button.`,
    },
  ];

  return (
    <AdminShell breadcrumb="Settings">
      <AdminToolbar title="Settings" description="Live status of the site's setup" />

      <section className="rounded-2xl border border-border bg-surface">
        <h2 className="border-b border-border p-5 font-display text-lg">Site status</h2>
        <ul className="divide-y divide-border">
          {checks.map((c) => (
            <li key={c.name} className="flex items-start gap-3 p-5">
              <span
                className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  c.ok ? "bg-verified-soft text-verified" : "bg-amber-100 text-amber-800"
                }`}
                aria-hidden
              >
                {c.ok ? "✓" : "!"}
              </span>
              <div>
                <div className="text-sm font-semibold text-fg">
                  {c.name} <span className="sr-only">{c.ok ? "OK" : "needs attention"}</span>
                </div>
                <div className="text-sm text-fg-muted">{c.detail}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 rounded-2xl border border-border bg-surface p-5">
        <h2 className="font-display text-lg">Where to change things</h2>
        <dl className="mt-3 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-fg">Secrets and keys</dt>
            <dd className="text-fg-muted">Vercel → Project → Settings → Environment Variables (then redeploy). Locally: .env.local.</dd>
          </div>
          <div>
            <dt className="font-semibold text-fg">WhatsApp number and offices</dt>
            <dd className="text-fg-muted">
              src/lib/contact.ts. Offices now: {OFFICES.join(", ")}.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-fg">Colours and fonts</dt>
            <dd className="text-fg-muted">src/app/globals.css (colours) and src/app/layout.tsx (font).</dd>
          </div>
          <div>
            <dt className="font-semibold text-fg">Staff accounts</dt>
            <dd className="text-fg-muted">Admin → Team.</dd>
          </div>
        </dl>
      </section>
    </AdminShell>
  );
}
