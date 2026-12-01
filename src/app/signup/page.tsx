import { redirect } from "next/navigation";
import { safeNext } from "@/lib/safe-next";

// Sign-up now lives on the same page as sign-in, as a tab.
// Old /signup links keep working by forwarding there.
export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const safe = safeNext(next, "");
  redirect(`/signin?tab=signup${safe ? `&next=${encodeURIComponent(safe)}` : ""}`);
}
