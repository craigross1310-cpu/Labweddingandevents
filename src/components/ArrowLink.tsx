import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
  variant?: "line" | "solid" | "outline";
  external?: boolean;
};

export function ArrowLink({ href, children, className = "", tone = "dark", variant = "line", external }: Props) {
  const base = "group eyebrow inline-flex items-center gap-4 transition-colors duration-500";
  const styles =
    variant === "solid"
      ? tone === "dark"
        ? "bg-espresso text-ivory px-7 py-4 hover:bg-ink"
        : "bg-ivory text-espresso px-7 py-4 hover:bg-paper"
      : variant === "outline"
        ? tone === "dark"
          ? "border border-espresso/60 px-7 py-4 hover:bg-espresso hover:text-ivory"
          : "border border-ivory/50 px-7 py-4 hover:bg-ivory hover:text-espresso"
        : "";
  const content = (
    <>
      <span className={variant === "line" ? "link-underline pb-1" : ""}>{children}</span>
      <span aria-hidden className="relative block h-px w-8 bg-current transition-[width] duration-500 group-hover:w-12">
        <span className="absolute -top-[3px] right-0 block h-[7px] w-[7px] rotate-45 border-r border-t border-current" />
      </span>
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );
}
