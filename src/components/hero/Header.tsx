import Link from "next/link";

export default function Header() {
  return (
    <header className="relative z-30 grid grid-cols-[1fr_auto] items-center gap-4 sm:grid-cols-[1fr_auto_1fr] px-4 pt-4 sm:px-6 sm:pt-5">
      <span aria-hidden className="hidden sm:block" />

      <Link
        href="/"
        className="font-display text-xl tracking-wide whitespace-nowrap text-accent uppercase sm:text-3xl"
        aria-label="Akula Sai, home"
      >
        Akula<span className="text-ink">.</span>Sai
      </Link>

      <div className="flex justify-end">
        <a
          href="mailto:saiakula620@gmail.com"
          className="group flex items-center gap-2 rounded-full bg-ink py-1.5 pr-1.5 pl-4 text-sm font-medium whitespace-nowrap text-paper"
        >
          Let&rsquo;s talk
          <span className="grid size-7 place-items-center rounded-full bg-accent transition-transform duration-300 group-hover:rotate-45">
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
              <path
                d="M4 12 12 4M5 4h7v7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}
