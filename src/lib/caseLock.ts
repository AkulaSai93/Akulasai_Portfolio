import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { LOCKED_SLUGS } from "@/components/case-study/projects";

/** Each locked case study has its own cookie, so unlocking one doesn't open the others. */
export const lockCookie = (slug: string) => `cs_unlock_${slug}`;

/**
 * One password for every locked case study. Uses CASE_STUDY_PASSWORD from the
 * environment when it's set (to keep it out of the public repo), else Design24.
 */
export const casePassword = () => process.env.CASE_STUDY_PASSWORD || "Design24";

export const isLockedSlug = (slug: string) => LOCKED_SLUGS.includes(slug);

/** Token stored in the cookie: a hash of the password and the case study, so changing the password locks everyone out again. */
export function unlockToken(slug: string): string {
  const pw = casePassword();
  return createHash("sha256").update(`akula-sai-case-study-v3:${slug}:${pw}`).digest("hex");
}

export async function isUnlocked(slug: string) {
  const token = unlockToken(slug);
  const store = await cookies();
  return store.get(lockCookie(slug))?.value === token;
}
