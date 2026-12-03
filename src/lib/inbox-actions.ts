"use server";

import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { getDb } from "./mongo";
import { getSession, isStudio } from "./auth";

const STATES = ["unread", "open", "replied", "archived"] as const;

/**
 * Save an inbox message's status and/or star to MongoDB, so they survive a refresh.
 * Staff only: anyone else gets an error and nothing is written.
 */
export async function updateInboxMessageAction(
  id: string,
  change: { state?: string; starred?: boolean },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const user = await getSession();
  if (!isStudio(user)) return { ok: false, error: "Not allowed." };
  if (!ObjectId.isValid(id)) return { ok: false, error: "Unknown message." };

  const set: Record<string, unknown> = { updatedAt: new Date() };
  if (change.state !== undefined) {
    const s = change.state.toLowerCase();
    if (!STATES.includes(s as (typeof STATES)[number])) return { ok: false, error: "Unknown status." };
    set.state = s;
  }
  if (change.starred !== undefined) set.starred = !!change.starred;

  const db = await getDb();
  const res = await db.collection("inbox").updateOne({ _id: new ObjectId(id) }, { $set: set });
  if (res.matchedCount === 0) return { ok: false, error: "Message not found." };
  revalidatePath("/admin/inbox");
  revalidatePath("/admin");
  return { ok: true };
}
