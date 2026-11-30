type Props = {
  className?: string;
  /** show the script "weddings & events" line */
  withScript?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
};

const sizes = {
  sm: { mark: "text-[1.7rem]", script: "text-[0.95rem] -mt-[0.35rem]" },
  md: { mark: "text-[2.1rem]", script: "text-[1.1rem] -mt-[0.45rem]" },
  lg: { mark: "text-[4.5rem]", script: "text-[2rem] -mt-[0.9rem]" },
  xl: { mark: "text-[clamp(6rem,24vw,22rem)]", script: "text-[clamp(2.4rem,8vw,7rem)] -mt-[clamp(1rem,3vw,3rem)]" },
};

/** Typographic recreation of the LAB "LaB — weddings & events" wordmark */
export function Logo({ className = "", withScript = true, size = "md" }: Props) {
  const s = sizes[size];
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`} aria-label="LAB Weddings & Events">
      <span aria-hidden className={`font-display font-bold tracking-[-0.03em] ${s.mark}`} style={{ lineHeight: 0.82, fontVariationSettings: "normal" }}>
        LaB
      </span>
      {withScript && (
        <span aria-hidden className={`font-script whitespace-nowrap ${s.script}`} style={{ lineHeight: 1.1 }}>
          weddings &amp; events
        </span>
      )}
    </span>
  );
}
