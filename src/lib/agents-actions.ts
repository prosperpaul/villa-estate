"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "./mongo";
import { getSession, isStudio } from "./auth";
import { listAgents } from "./agents-store";
import type { Agent } from "./agents";

type Result = { ok: true; slug: string } | { ok: false; error: string };

export type AgentInput = Pick<
  Agent,
  "name" | "role" | "basedIn" | "email" | "phone" | "joined" | "languages" | "letter" | "bio" | "expertise" | "initials"
>;

function slugify(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// Agents show up on many pages, so refresh the whole site after a change
function refreshSite() {
  revalidatePath("/", "layout");
}

/**
 * Add an agent (originalSlug = null) or update one. Staff only.
 * The slug (URL) is fixed when the agent is created, so existing links keep working.
 */
export async function saveAgentAction(originalSlug: string | null, input: AgentInput): Promise<Result> {
  if (!isStudio(await getSession())) return { ok: false, error: "You need to be signed in as studio staff." };

  const name = String(input.name ?? "").trim();
  if (!name) return { ok: false, error: "Please enter the agent's name." };
  const email = String(input.email ?? "").trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "That email doesn't look right." };
  const list = (v: unknown) => (Array.isArray(v) ? v : []).map((x) => String(x).trim()).filter(Boolean).slice(0, 20);

  const doc = {
    name: name.slice(0, 120),
    role: String(input.role ?? "").trim().slice(0, 80),
    basedIn: String(input.basedIn ?? "").trim().slice(0, 80),
    email,
    phone: String(input.phone ?? "").trim().slice(0, 40),
    joined: Number(input.joined) || new Date().getFullYear(),
    languages: list(input.languages),
    letter: String(input.letter ?? "").trim().slice(0, 1000),
    bio: list(input.bio).map((p) => p.slice(0, 3000)),
    expertise: list(input.expertise),
    initials:
      String(input.initials ?? "").trim().toUpperCase().slice(0, 3) ||
      name.split(/\s+/).map((w) => w[0]).join("").toUpperCase().slice(0, 2),
    updatedAt: new Date(),
  };

  const col = (await getDb()).collection("agents");
  await listAgents(); // makes sure the starting agents exist before we add to them

  if (originalSlug) {
    const res = await col.updateOne({ slug: originalSlug }, { $set: doc });
    if (res.matchedCount === 0) return { ok: false, error: "Agent not found." };
    refreshSite();
    return { ok: true, slug: originalSlug };
  }

  const base = slugify(name) || "agent";
  let slug = base;
  for (let n = 2; await col.findOne({ slug }); n++) slug = `${base}-${n}`;
  const order = (await col.countDocuments()) + 1;
  await col.insertOne({ ...doc, slug, order, archived: false, createdAt: new Date() });
  refreshSite();
  return { ok: true, slug };
}

/** Hide (archive) or restore an agent. Their listings stay; nothing is deleted. */
export async function setAgentArchivedAction(slug: string, archived: boolean): Promise<Result> {
  if (!isStudio(await getSession())) return { ok: false, error: "You need to be signed in as studio staff." };
  const res = await (await getDb()).collection("agents").updateOne({ slug }, { $set: { archived, updatedAt: new Date() } });
  if (res.matchedCount === 0) return { ok: false, error: "Agent not found." };
  refreshSite();
  return { ok: true, slug };
}
