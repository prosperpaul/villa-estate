// Makes a tiny blurred preview of every photo in /public.
//
// Why: on a slow phone connection a photo can take a second or two to arrive.
// Instead of an empty box, the page shows this ~200-byte blurry version straight
// away (it's written into the page itself), then the real photo fades in over it.
//
// Output: src/lib/blur-data.json, a map of "/path/to/photo.jpg" -> data URL.
// Runs automatically before every build (see "build" in package.json), so a
// photo added to /public gets its preview without anyone remembering to do it.
// Run it by hand with:  pnpm blur

import { readdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, "public");
const OUT = path.join(ROOT, "src", "lib", "blur-data.json");
const PHOTO = /\.(jpe?g|png|webp|avif)$/i;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (PHOTO.test(e.name)) out.push(p);
  }
  return out;
}

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  // Never block a deploy over previews: keep whatever file is already committed
  console.warn("make-blur: sharp is not available, keeping the existing blur-data.json");
  process.exit(0);
}

const map = {};
for (const file of (await walk(PUBLIC)).sort()) {
  const url = "/" + path.relative(PUBLIC, file).split(path.sep).join("/");
  try {
    // 16px wide is plenty: the browser stretches and blurs it
    const buf = await sharp(await readFile(file)).resize(16).webp({ quality: 50 }).toBuffer();
    map[url] = `data:image/webp;base64,${buf.toString("base64")}`;
  } catch (e) {
    console.warn(`make-blur: skipped ${url} (${e.message})`);
  }
}

await writeFile(OUT, JSON.stringify(map, null, 0) + "\n");
const kb = (Buffer.byteLength(JSON.stringify(map)) / 1024).toFixed(1);
console.log(`make-blur: ${Object.keys(map).length} previews, ${kb} KB -> src/lib/blur-data.json`);
