"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { EMAIL, MAILTO } from "@/data/site";
import { unlockCaseStudy, type UnlockState } from "@/lib/caseLockActions";

/** Shown instead of a locked case study until the visitor enters the password. */
export default function PasswordGate({ slug, title }: { slug: string; title: string }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<UnlockState, FormData>(unlockCaseStudy, {});

  // password accepted: re-render the page on the server, now with the case study
  useEffect(() => {
    if (!state.ok) return;
    router.refresh();
    window.scrollTo(0, 0);
  }, [state.ok, router]);

  return (
    <main className="grid min-h-[80dvh] place-items-center bg-paper px-4 py-24 text-ink">
      <div className="w-full max-w-md rounded-3xl border-2 border-ink bg-white p-7 shadow-[6px_6px_0_var(--color-ink)] sm:p-9">
        <span className="grid size-12 place-items-center rounded-full bg-accent text-paper" aria-hidden>
          <svg viewBox="0 0 24 24" className="size-6">
            <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
            <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>
        <h1 className="mt-5 text-2xl leading-tight font-bold tracking-[-0.02em] sm:text-3xl">{title} is protected</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
          Enter the password to view this case study.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
          Need access? Email me at{" "}
          <a href={`${MAILTO}?subject=${encodeURIComponent(`Access to the ${title} case study`)}`} className="font-semibold text-accent underline underline-offset-2">
            {EMAIL}
          </a>{" "}
          and I&rsquo;ll share the password.
        </p>

        <form action={action} className="mt-6 flex flex-col gap-3">
          <input type="hidden" name="slug" value={slug} />
          <label htmlFor="cs-password" className="sr-only">
            Password
          </label>
          <input
            id="cs-password"
            name="password"
            type="password"
            autoComplete="off"
            autoFocus
            required
            placeholder="Password"
            aria-invalid={!!state.error}
            aria-describedby={state.error ? "cs-password-error" : undefined}
            className="w-full rounded-xl border-2 border-ink bg-paper px-4 py-3 text-base outline-none focus:border-accent"
          />
          {state.error && (
            <p id="cs-password-error" role="alert" className="text-sm font-medium text-accent">
              {state.error}
            </p>
          )}
          <button
            type="submit"
            disabled={pending || state.ok}
            className="rounded-xl bg-ink px-5 py-3 text-base font-semibold text-paper transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {pending || state.ok ? "Unlocking…" : "Unlock case study"}
          </button>
        </form>
      </div>
    </main>
  );
}
