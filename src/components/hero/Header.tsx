import Link from "next/link";

// top bar: just the logo. Navigation lives in the floating dock (DockNav).
export default function Header() {
  return (
    <header className="relative z-30 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5">
      <Link
        href="/"
        className="font-display text-2xl tracking-wide whitespace-nowrap text-accent uppercase sm:text-3xl"
        aria-label="Akula Sai, home"
      >
        Akula<span className="text-ink">.</span>Sai
      </Link>
    </header>
  );
}
