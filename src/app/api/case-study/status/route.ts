import { isLockedSlug, isUnlocked } from "@/lib/caseLock";

/** Tells a case study page whether its unlock is still valid (used when the browser restores it with Back/Forward). */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  const unlocked = isLockedSlug(slug) ? await isUnlocked(slug) : true;
  return Response.json({ unlocked }, { headers: { "Cache-Control": "no-store" } });
}
