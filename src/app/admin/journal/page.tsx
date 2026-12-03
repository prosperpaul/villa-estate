import AdminJournalClient from "./AdminJournalClient";
import { listArticles } from "@/lib/articles-store";

export const metadata = { title: "Journal, Admin" };

// Server part: load every article (drafts too) from MongoDB, then hand them to the client UI
export default async function AdminJournalPage() {
  const articles = await listArticles({ includeDrafts: true });
  return <AdminJournalClient articles={articles} />;
}
