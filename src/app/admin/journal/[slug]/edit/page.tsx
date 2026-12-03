import Link from "next/link";
import { notFound } from "next/navigation";
import AdminShell from "@/components/AdminShell";
import AdminToolbar from "@/components/admin/AdminToolbar";
import ArticleForm from "@/components/admin/ArticleForm";
import { getArticle } from "@/lib/articles-store";
import { listAgents } from "@/lib/agents-store";

export default async function EditArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [a, agents] = await Promise.all([getArticle(slug, { includeDrafts: true }), listAgents()]);
  if (!a) return notFound();

  return (
    <AdminShell breadcrumb={`Journal / ${a.title}`}>
      <AdminToolbar title={a.title} description={`${a.department} · ${a.author} · ${a.date}`}>
        {a.published !== false && <Link href={`/journal/${a.slug}`} className="btn btn-secondary">View on site</Link>}
      </AdminToolbar>
      <ArticleForm mode="edit" initial={a} authors={agents.map((ag) => ({ name: ag.name, role: ag.role }))} />
    </AdminShell>
  );
}
