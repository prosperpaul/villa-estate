import dns from "node:dns";
import { MongoClient, type Db, type MongoClientOptions } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is not set. Add it to .env.local.");
}

/**
 * Atlas "mongodb+srv://" addresses need an SRV lookup. Some home/ISP routers
 * can't answer those, so locally the cluster looks like it doesn't exist
 * (querySrv ENOTFOUND / ECONNREFUSED). Anywhere except Vercel (your own
 * computer, in dev or a local production build), ask Google / Cloudflare DNS
 * instead. Vercel sets VERCEL=1 and its DNS works fine, so the live site is untouched.
 */
if (!process.env.VERCEL) {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

/**
 * In development on Windows, antivirus / SSL-inspection tools sometimes break
 * the TLS handshake to Atlas. These options relax cert verification ONLY in
 * dev. Production keeps strict checks.
 */
const options: MongoClientOptions =
  process.env.NODE_ENV === "development"
    ? { tlsAllowInvalidCertificates: true, tlsAllowInvalidHostnames: true }
    : {};

// Singleton MongoClient. In dev, Next.js hot-reloads modules — we cache the
// client on globalThis so we don't open a new connection on every reload.
let client: MongoClient;

declare global {
  var _mongoClient: MongoClient | undefined;
}

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClient) {
    global._mongoClient = new MongoClient(uri, options);
  }
  client = global._mongoClient;
} else {
  client = new MongoClient(uri, options);
}

export default client;

export async function getDb(): Promise<Db> {
  return client.db("vilaestate");
}
