"use server";

import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { signIn, signOut as nextSignOut } from "@/auth";
import { getDb } from "@/lib/mongo";
import { safeNext } from "@/lib/safe-next";

const STUDIO_ROLES = ["owner", "admin", "editor"];

export async function signInAction(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string }> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  try {
    await signIn("credentials", { email, password, redirect: false });
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: "Email or password is incorrect." };
    }
    throw err;
  }

  // Staff land in admin, everyone else on the site. A ?next= path wins,
  // but only if it points to a page on this site (see safeNext).
  const db = await getDb();
  const user = await db.collection("users").findOne({ email });
  const fallback = user && STUDIO_ROLES.includes(user.role) ? "/admin" : "/residences";
  redirect(safeNext(String(formData.get("next") ?? ""), fallback));
}

export async function signOutAction() {
  await nextSignOut({ redirect: false });
  redirect("/signin");
}
