import Link from "next/link";
import AdminShell from "@/components/AdminShell";
import AdminToolbar from "@/components/admin/AdminToolbar";
import ArticleForm from "@/components/admin/ArticleForm";
import { listAgents } from "@/lib/agents-store";

export const metadata = { title: "New article, Admin" };

export default async function NewArticlePage() {
  const agents = await listAgents();
  return (
    <AdminShell breadcrumb="Journal / New article">
      <AdminToolbar title="New article">
        <Link href="/admin/journal" className="btn btn-secondary">← Cancel</Link>
      </AdminToolbar>
      <ArticleForm mode="new" authors={agents.map((ag) => ({ name: ag.name, role: ag.role }))} />
    </AdminShell>
  );
}
