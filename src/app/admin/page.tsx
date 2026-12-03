import Image from "next/image";
import Link from "next/link";
import AdminShell from "@/components/AdminShell";
import { listAllResidences } from "@/lib/residences";
import { listAgents } from "@/lib/agents-store";
import { formatPrice } from "@/lib/format";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/mongo";

export const metadata = { title: "Admin, Haven Properties" };

// Everything on this page comes from the database; nothing is placeholder.
export default async function AdminPage() {
  const agents = await listAgents({ includeArchived: true });
  const db = await getDb();
  const [user, residences, inbox] = await Promise.all([
    getSession(),
    listAllResidences(),
    db.collection("inbox").find({}).sort({ createdAt: -1 }).limit(100).toArray(),
  ]);

  const live = residences.filter((r) => r.published !== false);
  const pending = residences.filter((r) => r.published === false).length;
  const available = live.filter((r) => r.status === "Available").length;
  const reserved = live.filter((r) => r.status === "Reserved").length;
  const unread = inbox.filter((m) => (m.state ?? "unread") === "unread").length;
  const open = inbox.filter((m) => m.state === "open").length;

  // Greeting in Lagos time
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Africa/Lagos" }).format(new Date()));
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const firstName = user?.name?.split(" ")[0] ?? "";

  const todo = [
    unread > 0 && `${unread} unread enquir${unread === 1 ? "y" : "ies"}`,
    pending > 0 && `${pending} listing${pending === 1 ? "" : "s"} waiting for review`,
  ].filter(Boolean);

  return (
    <AdminShell breadcrumb="Overview">
      <div>
        <h1 className="font-display text-3xl tracking-tight">
          {greeting}{firstName && `, ${firstName}`}.
        </h1>
        <p className="mt-1 text-sm text-fg-muted">
          {todo.length ? `You have ${todo.join(" and ")}.` : "You're all caught up."}
        </p>
      </div>

      {/* KPIs */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Kpi label="Listings on the site" value={String(live.length)} note={`${residences.length} in total`} href="/admin/residences" />
        <Kpi label="Waiting for review" value={String(pending)} note="Landlord submissions" href="/admin/residences" tone={pending ? "warn" : "flat"} />
        <Kpi label="Available" value={`${available} / ${live.length}`} note={`${reserved} reserved`} href="/residences" />
        <Kpi label="Enquiries to answer" value={String(unread + open)} note={`${unread} unread`} href="/admin/inbox" tone={unread ? "warn" : "flat"} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent residences */}
        <section className="rounded-2xl border border-border bg-surface lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border p-5">
            <div>
              <h2 className="font-display text-lg">Residences</h2>
              <p className="text-sm text-fg-muted">Status and asking price</p>
            </div>
            <Link href="/admin/residences" className="text-sm text-brand hover:underline">Manage all →</Link>
          </div>

          {residences.length === 0 ? (
            <p className="p-5 text-sm text-fg-muted">No listings yet.</p>
          ) : (
            <div className="divide-y divide-border">
              {residences.slice(0, 6).map((r) => {
                const agent = agents.find((a) => a.slug === r.agentSlug);
                return (
                  <div key={r.slug} className="grid grid-cols-12 items-center gap-4 px-5 py-4">
                    <div className="col-span-12 flex items-center gap-3 md:col-span-5">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                        {r.cover && <Image src={r.cover} alt="" fill sizes="48px" className="object-cover" />}
                      </div>
                      <div className="min-w-0">
                        <Link href={`/admin/residences/${r.slug}/edit`} className="block truncate font-medium text-fg hover:text-brand">
                          {r.name}
                        </Link>
                        <div className="truncate text-xs text-fg-muted">{r.location.town}, {r.location.country}</div>
                      </div>
                    </div>
                    <div className="col-span-4 hidden text-sm md:col-span-2 md:block">
                      {r.published === false ? (
                        <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">Pending</span>
                      ) : (
                        <StatusBadge status={r.status} />
                      )}
                    </div>
                    <div className="col-span-4 hidden text-sm text-fg-muted md:col-span-2 md:block">{agent?.name.split(" ")[0]}</div>
                    <div className="col-span-8 text-sm font-medium text-fg tnum md:col-span-2 md:text-right">
                      {formatPrice(r.price, r.currency)}
                    </div>
                    <div className="col-span-4 text-right md:col-span-1">
                      <Link href={`/admin/residences/${r.slug}/edit`} className="text-sm text-brand hover:underline">Edit</Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Latest enquiries (real inbox) */}
        <section className="rounded-2xl border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border p-5">
            <h2 className="font-display text-lg">Latest enquiries</h2>
            <Link href="/admin/inbox" className="text-sm text-brand hover:underline">Open inbox →</Link>
          </div>
          {inbox.length === 0 ? (
            <p className="p-5 text-sm text-fg-muted">No enquiries yet. They appear here when visitors book a viewing or contact an agent.</p>
          ) : (
            <ul className="divide-y divide-border">
              {inbox.slice(0, 5).map((m) => {
                const isUnread = (m.state ?? "unread") === "unread";
                const about = m.residenceSlug ? residences.find((r) => r.slug === m.residenceSlug)?.name : undefined;
                return (
                  <li key={m._id.toString()}>
                    <Link href="/admin/inbox" className="flex items-start gap-3 p-4 hover:bg-surface-2">
                      <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${isUnread ? "bg-brand" : "bg-transparent"}`} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className={`truncate text-sm ${isUnread ? "font-semibold text-fg" : "text-fg-muted"}`}>{m.name}</span>
                          <span className="shrink-0 text-xs text-fg-subtle">{shortDate(m.createdAt as Date)}</span>
                        </div>
                        <p className="truncate text-sm text-fg-muted">{about ? `About ${about}` : "General enquiry"}</p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Agents with their real listing counts */}
        <section className="rounded-2xl border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border p-5">
            <h2 className="font-display text-lg">Agents</h2>
            <Link href="/admin/agents" className="text-sm text-brand hover:underline">Manage →</Link>
          </div>
          <ul className="divide-y divide-border">
            {agents.slice(0, 5).map((a) => (
              <li key={a.slug} className="flex items-center gap-3 p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-sm font-medium text-brand">{a.initials}</div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{a.name}</div>
                  <div className="truncate text-xs text-fg-muted">{a.basedIn}</div>
                </div>
                <div className="text-sm tnum text-fg" title="Listings">{residences.filter((r) => r.agentSlug === a.slug).length}</div>
              </li>
            ))}
          </ul>
        </section>

        {/* Shortcuts */}
        <section className="rounded-2xl border border-border bg-surface lg:col-span-2">
          <div className="border-b border-border p-5">
            <h2 className="font-display text-lg">Quick actions</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
            <Shortcut href="/admin/residences/new" title="Add a residence" body="Create a new listing" />
            <Shortcut href="/admin/residences" title="Review submissions" body={`${pending} waiting for approval`} />
            <Shortcut href="/admin/inbox" title="Answer enquiries" body={`${unread} unread`} />
            <Shortcut href="/" title="View the public site" body="See what visitors see" />
          </div>
        </section>
      </div>
    </AdminShell>
  );
}

function Kpi({ label, value, note, href, tone = "flat" }: { label: string; value: string; note: string; href: string; tone?: "warn" | "flat" }) {
  return (
    <Link href={href} className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-brand">
      <div className="text-xs uppercase tracking-wider text-fg-subtle">{label}</div>
      <div className="mt-2 font-display text-3xl text-fg tnum">{value}</div>
      <div className={`mt-2 text-xs ${tone === "warn" ? "text-amber-700" : "text-fg-muted"}`}>{note}</div>
    </Link>
  );
}

function Shortcut({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link href={href} className="rounded-xl border border-border p-4 transition-colors hover:border-brand hover:bg-surface-2">
      <div className="text-sm font-semibold text-fg">{title} →</div>
      <div className="mt-0.5 text-xs text-fg-muted">{body}</div>
    </Link>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "Available"
      ? "bg-brand-soft text-brand"
      : status === "Reserved"
        ? "bg-amber-100 text-amber-800"
        : status === "Sold"
          ? "bg-surface-2 text-fg-muted line-through"
          : "bg-surface-2 text-fg-muted";
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>{status}</span>;
}

function shortDate(d: Date | undefined): string {
  if (!d) return "";
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Africa/Lagos" }).format(d);
}
