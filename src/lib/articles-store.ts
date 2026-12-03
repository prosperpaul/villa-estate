import { getDb } from "./mongo";
import { seedArticles, type Article } from "./articles";

/**
 * Journal articles live in the MongoDB "articles" collection.
 * Server-only (it talks to the database). Client components get articles as props.
 */
const COLLECTION = "articles";
let ready: Promise<void> | null = null;

// First run: copy the starting articles in once (unique slug index prevents duplicates)
function ensureSeeded(): Promise<void> {
  ready ??= (async () => {
    const col = (await getDb()).collection(COLLECTION);
    await col.createIndex({ slug: 1 }, { unique: true });
    if ((await col.estimatedDocumentCount()) > 0) return;
    const now = new Date();
    await col
      .insertMany(seedArticles.map((a, i) => ({ ...a, published: true, order: i, createdAt: now })), { ordered: false })
      .catch(() => {});
  })().catch((e) => {
    ready = null;
    throw e;
  });
  return ready;
}

function toArticle(d: Record<string, unknown>): Article {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { _id, order, createdAt, updatedAt, ...rest } = d;
  return rest as unknown as Article;
}

/** Published articles, newest additions last (same order as the original issue). Admin passes { includeDrafts: true }. */
export async function listArticles(opts: { includeDrafts?: boolean } = {}): Promise<Article[]> {
  await ensureSeeded();
  const filter = opts.includeDrafts ? {} : { published: { $ne: false } };
  const docs = await (await getDb()).collection(COLLECTION).find(filter).sort({ order: 1, createdAt: 1 }).toArray();
  return docs.map(toArticle);
}

export async function getArticle(slug: string, opts: { includeDrafts?: boolean } = {}): Promise<Article | null> {
  await ensureSeeded();
  const filter = opts.includeDrafts ? { slug } : { slug, published: { $ne: false } };
  const doc = await (await getDb()).collection(COLLECTION).findOne(filter);
  return doc ? toArticle(doc) : null;
}
