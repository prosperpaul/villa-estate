"use server";

import { redirect } from "next/navigation";
import { ACCOUNT_TYPES, register, type AccountType } from "@/lib/auth";
import { signIn } from "@/auth";
import { safeNext } from "@/lib/safe-next";

// Where each kind of new client starts
const START: Record<AccountType, string> = {
  buyer: "/residences",
  agent: "/agents",
  landlord: "/list-property",
};

export async function signUpAction(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string }> {
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const rawType = String(formData.get("accountType") ?? "buyer");
  const accountType: AccountType = ACCOUNT_TYPES.includes(rawType as AccountType) ? (rawType as AccountType) : "buyer";

  // Role is always "member": the account type is a label, never a permission
  const result = await register(name, email, password, "member", accountType);
  if (!result.ok) {
    return { error: result.error };
  }

  await signIn("credentials", { email, password, redirect: false });
  redirect(safeNext(String(formData.get("next") ?? ""), START[accountType]));
}
