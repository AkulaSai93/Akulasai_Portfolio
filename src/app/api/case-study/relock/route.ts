import { cookies } from "next/headers";
import { isLockedSlug, lockCookie } from "@/lib/caseLock";

/** Locks a case study again (called when the visitor leaves it), so the next visit asks for the password. */
export async function POST(request: Request) {
  const slug = (await request.text()).trim();
  if (isLockedSlug(slug)) (await cookies()).delete(lockCookie(slug));
  return new Response(null, { status: 204 });
}
