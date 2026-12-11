"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// pending re-locks, so a quick unmount + remount (React dev mode) doesn't lock the page you're still on
const pending = new Map<string, ReturnType<typeof setTimeout>>();

const relock = (slug: string) => navigator.sendBeacon("/api/case-study/relock", slug);

/**
 * Every visit to a locked case study asks for the password:
 * leaving the page locks it again, and if the browser brings the page back
 * from its cache (Back/Forward) after it was locked, it re-checks and shows the password screen.
 */
export default function RelockOnLeave({ slug }: { slug: string }) {
  const router = useRouter();

  useEffect(() => {
    clearTimeout(pending.get(slug));
    pending.delete(slug);

    // restored from history after leaving? the unlock is gone, so ask again
    fetch(`/api/case-study/status?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((s: { unlocked: boolean }) => {
        if (!s.unlocked) router.refresh();
      })
      .catch(() => {});

    const onHide = () => relock(slug); // tab closed, reload, or leaving the site
    window.addEventListener("pagehide", onHide);
    return () => {
      window.removeEventListener("pagehide", onHide);
      // navigated to another page inside the site
      pending.set(
        slug,
        setTimeout(() => {
          pending.delete(slug);
          relock(slug);
        }, 150),
      );
    };
  }, [slug, router]);

  return null;
}
