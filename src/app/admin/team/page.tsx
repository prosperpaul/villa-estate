import AdminShell from "@/components/AdminShell";
import AdminToolbar from "@/components/admin/AdminToolbar";
import StatusBadge from "@/components/admin/StatusBadge";
import { getDb } from "@/lib/mongo";

export const metadata = { title: "Team, Admin" };

const STUDIO_ROLES = ["owner", "admin", "editor"];

// Real staff accounts from MongoDB. Passwords are never read here.
export default async function TeamPage() {
  const db = await getDb();
  const [staff, members] = await Promise.all([
    db
      .collection("users")
      .find({ role: { $in: STUDIO_ROLES } }, { projection: { name: 1, email: 1, role: 1, initials: 1, createdAt: 1 } })
      .sort({ createdAt: 1 })
      .toArray(),
    db.collection("users").countDocuments({ role: "member" }),
  ]);
  const inviteOn = (process.env.STUDIO_INVITE_CODE ?? "").length >= 12;

  return (
    <AdminShell breadcrumb="Team">
      <AdminToolbar
        title="Team"
        description={`${staff.length} staff account${staff.length === 1 ? "" : "s"} · ${members} customer account${members === 1 ? "" : "s"}`}
      />

      {/* How to add someone: the real, working route */}
      <section className="mb-6 rounded-2xl border border-border bg-surface p-5">
        <h2 className="font-display text-lg">Add a team member</h2>
        {inviteOn ? (
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-fg-muted">
            <li>
              Send them the staff sign-up link: <span className="font-semibold text-fg">/studio-signup</span> on your site.
            </li>
            <li>Give them the studio invite code privately (it&apos;s the STUDIO_INVITE_CODE value you set on Vercel).</li>
            <li>Once they sign up, they appear in the list below with editor access.</li>
          </ol>
        ) : (
          <p className="mt-2 text-sm text-amber-700">
            Staff sign-up is switched off because STUDIO_INVITE_CODE isn&apos;t set. Add it (12+ characters) in your
            environment variables, then restart or redeploy.
          </p>
        )}
      </section>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2 text-left text-xs uppercase tracking-wider text-fg-subtle">
              <th className="px-4 py-3">Member</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Access</th>
              <th className="px-4 py-3">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {staff.map((m) => (
              <tr key={m._id.toString()} className="hover:bg-surface-2">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-xs font-medium text-brand">
                      {m.initials ?? String(m.name ?? "?").slice(0, 2).toUpperCase()}
                    </div>
                    <div className="font-medium text-fg">{m.name}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-fg-muted">{m.email}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={String(m.role).charAt(0).toUpperCase() + String(m.role).slice(1)} />
                </td>
                <td className="px-4 py-3 text-fg-muted">
                  {m.createdAt ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(m.createdAt as Date) : "Unknown"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {staff.length === 0 && <p className="p-6 text-center text-sm text-fg-muted">No staff accounts yet.</p>}
      </div>
    </AdminShell>
  );
}
