const phrases = [
  "Problem statement to prototype in 48 hours",
  "Making every tap a story",
  "Turning ideas into experiences",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {phrases.map((p) => (
        <span key={p} className="flex items-center">
          <span className="px-6 whitespace-nowrap">{p}</span>
          <svg viewBox="0 0 20 20" className="size-6 shrink-0 text-ink" aria-hidden>
            <path
              d="M10 0c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10C5.4 9.4 9.4 5.4 10 0Z"
              fill="currentColor"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative z-20 -mx-[10vw] -rotate-3 overflow-hidden rounded-full bg-accent py-4 pl-[13vw] sm:py-5">
      {/* the band runs 10vw past each edge; the left padding puts the first phrase on screen at load */}
      <p className="sr-only">{phrases.join(". ")}</p>
      <div
        className="flex w-max animate-marquee font-display text-4xl text-paper uppercase sm:text-6xl"
        aria-hidden
      >
        <Row />
        <Row />
      </div>
    </div>
  );
}
