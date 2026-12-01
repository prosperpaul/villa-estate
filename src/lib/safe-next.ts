/**
 * Only allow redirects to paths on THIS site.
 *
 * Without this, a link like /signin?next=https://evil.example would send
 * people to another website right after a real sign-in (an "open redirect"),
 * which scammers use to make phishing pages look trustworthy.
 *
 *   safeNext("/admin")              -> "/admin"
 *   safeNext("https://evil.example") -> fallback
 *   safeNext("//evil.example")       -> fallback  (protocol-relative URL)
 *   safeNext("/\\evil.example")      -> fallback  (backslash trick)
 */
export function safeNext(raw: string | null | undefined, fallback: string): string {
  const next = String(raw ?? "").trim();
  if (!next.startsWith("/")) return fallback;
  if (next.startsWith("//") || next.startsWith("/\\")) return fallback;
  if (/[\r\n\t]/.test(next)) return fallback;
  return next.slice(0, 500);
}
