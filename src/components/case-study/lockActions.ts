"use server";

import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { isLockedSlug, lockCookie, unlockToken } from "@/lib/caseLock";

export type UnlockState = { error?: string; ok?: boolean };

/** Checks the password on the server and, if it matches, unlocks only this case study until the browser is closed. */
export async function unlockCaseStudy(_prev: UnlockState, formData: FormData): Promise<UnlockState> {
  const slug = String(formData.get("slug") ?? "");
  if (!isLockedSlug(slug)) return { error: "Unknown case study." };
  const expected = process.env.CASE_STUDY_PASSWORD;
  const token = unlockToken(slug);
  if (!expected || !token) return { error: "Password isn't set up yet." };

  const given = Buffer.from(String(formData.get("password") ?? ""));
  const want = Buffer.from(expected);
  if (given.length !== want.length || !timingSafeEqual(given, want)) {
    return { error: "Wrong password. Try again." };
  }

  (await cookies()).set(lockCookie(slug), token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return { ok: true };
}
