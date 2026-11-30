/** Slow-moving line of neon-style phrases — the signs LAB hires out */
export function NeonMarquee({ phrases }: { phrases: string[] }) {
  const row = (
    <div className="flex shrink-0 items-center gap-16 pr-16 md:gap-24 md:pr-24">
      {phrases.map((p) => (
        <span key={p} className="flex items-center gap-16 md:gap-24">
          <span className="neon neon-flicker whitespace-nowrap font-script text-[clamp(3rem,7vw,6.5rem)] leading-[1.4]">{p}</span>
          <span className="block h-1.5 w-1.5 rotate-45 bg-champagne/70" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative flex overflow-hidden" aria-label={`Neon signs: ${phrases.join(", ")}`} role="img">
      <div className="marquee-track flex w-max" aria-hidden>
        {row}
        {row}
      </div>
    </div>
  );
}
