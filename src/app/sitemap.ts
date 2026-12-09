import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { listResidences } from "@/lib/residences";
import { listAgents } from "@/lib/agents-store";
import { listArticles } from "@/lib/articles-store";

// Served at /sitemap.xml: the list of pages Google should know about.
// Only published listings, active agents and published articles are included,
// because the list functions already leave hidden ones out.
export const revalidate = 3600; // rebuilt at most once an hour

type Freq = "daily" | "weekly" | "monthly" | "yearly";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [residences, agents, articles] = await Promise.all([listResidences(), listAgents(), listArticles()]);
  const page = (path: string, priority: number, changeFrequency: Freq) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "daily"),
    page("/residences", 0.9, "daily"),
    page("/agents", 0.7, "weekly"),
    page("/journal", 0.6, "weekly"),
    page("/mortgage", 0.6, "monthly"),
    page("/list-property", 0.6, "monthly"),
    page("/about", 0.5, "monthly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
    ...residences.map((r) => page(`/residences/${r.slug}`, 0.8, "weekly")),
    ...agents.map((a) => page(`/agents/${a.slug}`, 0.5, "monthly")),
    ...articles.map((a) => page(`/journal/${a.slug}`, 0.5, "monthly")),
  ];
}
