import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { LOCKED_SLUGS } from "@/components/case-study/projects";

/** Each locked case study has its own cookie, so unlocking one doesn't open the others. */
export const lockCookie = (slug: string) => `cs_unlock_${slug}`;

export const isLockedSlug = (slug: string) => LOCKED_SLUGS.includes(slug);

/** Token stored in the cookie: a hash of the password and the case study, so changing the password locks everyone out again. */
export function unlockToken(slug: string) {
  const pw = process.env.CASE_STUDY_PASSWORD;
  if (!pw) return null;
  return createHash("sha256").update(`akula-sai-case-study-v3:${slug}:${pw}`).digest("hex");
}

export async function isUnlocked(slug: string) {
  const token = unlockToken(slug);
  if (!token) return false;
  const store = await cookies();
  return store.get(lockCookie(slug))?.value === token;
}
