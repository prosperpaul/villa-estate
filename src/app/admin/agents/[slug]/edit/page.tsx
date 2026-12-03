import Link from "next/link";
import { notFound } from "next/navigation";
import AdminShell from "@/components/AdminShell";
import AdminToolbar from "@/components/admin/AdminToolbar";
import AgentForm from "@/components/admin/AgentForm";
import { getAgent } from "@/lib/agents-store";

export default async function EditAgentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await getAgent(slug, { includeArchived: true });
  if (!a) return notFound();

  return (
    <AdminShell breadcrumb={`Agents / ${a.name}`}>
      <AdminToolbar title={a.name} description={`${a.role} · ${a.basedIn}${a.archived ? " · Archived" : ""}`}>
        {!a.archived && <Link href={`/agents/${a.slug}`} className="btn btn-secondary">View on site</Link>}
      </AdminToolbar>
      <AgentForm mode="edit" initial={a} />
    </AdminShell>
  );
}
