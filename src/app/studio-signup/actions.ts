"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { register } from "@/lib/auth";
import { signIn } from "@/auth";

/**
 * Compare the typed invite code with STUDIO_INVITE_CODE without leaking timing.
 * Both are hashed first so they're always the same length for timingSafeEqual.
 */
function inviteCodeMatches(typed: string): boolean {
  const expected = process.env.STUDIO_INVITE_CODE ?? "";
  if (expected.length < 12) return false; // not set (or too weak): staff sign-up is switched off
  const a = createHash("sha256").update(typed).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

// Staff accounts get the "editor" role, which can use admin.
// That's why this requires the private invite code.
export async function studioSignUpAction(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string }> {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const code = String(formData.get("inviteCode") ?? "").trim();

  if (!inviteCodeMatches(code)) {
    return { error: "That invite code isn't valid. Ask an owner for the current studio code." };
  }

  const result = await register(name, email, password, "editor");
  if (!result.ok) {
    return { error: result.error };
  }

  await signIn("credentials", { email, password, redirect: false });
  redirect("/admin");
}
