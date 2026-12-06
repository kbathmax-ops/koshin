"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DREAMS_COOKIE, accessToken, codeMatches } from "@/lib/dreams-auth";

export type UnlockState = { error: string | null };

export async function unlockDreams(
  _prev: UnlockState,
  formData: FormData
): Promise<UnlockState> {
  const input = String(formData.get("code") ?? "");
  const token = accessToken();

  if (!token || !codeMatches(input)) {
    return { error: "That code doesn't work." };
  }

  (await cookies()).set(DREAMS_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  redirect("/dreams");
}

export async function lockDreams() {
  (await cookies()).delete(DREAMS_COOKIE);
  redirect("/");
}
