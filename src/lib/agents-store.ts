import { getDb } from "./mongo";
import { seedAgents, type Agent } from "./agents";

/**
 * Agents live in the MongoDB "agents" collection.
 * Server-only (it talks to the database). Client components get agents as props.
 */
const COLLECTION = "agents";
let ready: Promise<void> | null = null;

// First run: copy the starting agents in once. The unique slug index means a
// second copy (e.g. two build workers at the same moment) can't create duplicates.
function ensureSeeded(): Promise<void> {
  ready ??= (async () => {
    const col = (await getDb()).collection(COLLECTION);
    await col.createIndex({ slug: 1 }, { unique: true });
    if ((await col.estimatedDocumentCount()) > 0) return;
    const now = new Date();
    await col
      .insertMany(seedAgents.map((a, i) => ({ ...a, order: i, createdAt: now })), { ordered: false })
      .catch(() => {}); // duplicate-slug errors from a parallel seed are fine
  })().catch((e) => {
    ready = null; // let the next request retry
    throw e;
  });
  return ready;
}

// Strip Mongo-only fields so the result can be passed to client components
function toAgent(d: Record<string, unknown>): Agent {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { _id, order, createdAt, updatedAt, ...rest } = d;
  return rest as unknown as Agent;
}

/** Agents shown on the site. Pass { includeArchived: true } in admin. */
export async function listAgents(opts: { includeArchived?: boolean } = {}): Promise<Agent[]> {
  await ensureSeeded();
  const filter = opts.includeArchived ? {} : { archived: { $ne: true } };
  const docs = await (await getDb()).collection(COLLECTION).find(filter).sort({ order: 1, createdAt: 1 }).toArray();
  return docs.map(toAgent);
}

/** One agent by slug, or null. Archived agents are only returned with includeArchived. */
export async function getAgent(slug: string, opts: { includeArchived?: boolean } = {}): Promise<Agent | null> {
  await ensureSeeded();
  const filter = opts.includeArchived ? { slug } : { slug, archived: { $ne: true } };
  const doc = await (await getDb()).collection(COLLECTION).findOne(filter);
  return doc ? toAgent(doc) : null;
}
