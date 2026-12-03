"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "./mongo";
import { getSession, isStudio } from "./auth";
import { listArticles } from "./articles-store";
import type { Article } from "./articles";

type Result = { ok: true; slug: string } | { ok: false; error: string };

export type ArticleInput = Pick<
  Article,
  "title" | "department" | "dek" | "author" | "authorRole" | "date" | "readingMinutes" | "cover" | "body" | "pullquote" | "published"
>;

const DEPARTMENTS: Article["department"][] = ["Field Notes", "Architects in Conversation", "The Coast Issue", "Marginalia"];

function slugify(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** Create (originalSlug = null) or update a journal article. Staff only. */
export async function saveArticleAction(originalSlug: string | null, input: ArticleInput): Promise<Result> {
  if (!isStudio(await getSession())) return { ok: false, error: "You need to be signed in as studio staff." };

  const title = String(input.title ?? "").trim();
  if (!title) return { ok: false, error: "Please give the article a title." };
  const body = (Array.isArray(input.body) ? input.body : []).map((p) => String(p).trim()).filter(Boolean);
  if (body.length === 0) return { ok: false, error: "The article needs some body text." };
  const cover = String(input.cover ?? "").trim();
  if (!cover) return { ok: false, error: "Please choose a cover photo (copy a path from the Media library)." };
  if (!cover.startsWith("/")) {
    return { ok: false, error: "Cover must be a path to a photo on the site, e.g. /haven/hero.jpg (see Media library)." };
  }

  const doc = {
    title: title.slice(0, 200),
    department: DEPARTMENTS.includes(input.department) ? input.department : "Field Notes",
    dek: String(input.dek ?? "").trim().slice(0, 300),
    author: String(input.author ?? "").trim().slice(0, 120),
    authorRole: String(input.authorRole ?? "").trim().slice(0, 120),
    date: String(input.date ?? "").trim().slice(0, 60),
    readingMinutes: Math.max(1, Math.min(120, Number(input.readingMinutes) || 1)),
    cover,
    body: body.map((p) => p.slice(0, 10000)).slice(0, 200),
    pullquote: String(input.pullquote ?? "").trim().slice(0, 500) || undefined,
    published: input.published !== false,
    updatedAt: new Date(),
  };

  const col = (await getDb()).collection("articles");
  await listArticles(); // make sure the starting articles exist first

  let slug = originalSlug;
  if (slug) {
    const res = await col.updateOne({ slug }, { $set: doc });
    if (res.matchedCount === 0) return { ok: false, error: "Article not found." };
  } else {
    const base = slugify(title) || "article";
    slug = base;
    for (let n = 2; await col.findOne({ slug }); n++) slug = `${base}-${n}`;
    const order = (await col.countDocuments()) + 1;
    await col.insertOne({ ...doc, slug, order, createdAt: new Date() });
  }

  revalidatePath("/journal");
  revalidatePath(`/journal/${slug}`);
  revalidatePath("/admin/journal");
  return { ok: true, slug };
}
