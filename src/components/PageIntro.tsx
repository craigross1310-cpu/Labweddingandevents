import { MaskText, Reveal } from "./Reveal";

export function PageIntro({
  eyebrow,
  lines,
  lede,
  children,
}: {
  eyebrow: string;
  lines: React.ReactNode[];
  lede?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="container-lux pb-16 pt-36 md:pb-24 md:pt-48">
      <Reveal>
        <p className="eyebrow text-taupe">{eyebrow}</p>
      </Reveal>
      <MaskText as="h1" immediate delay={0.1} className="display-xl mt-8 max-w-[14ch]" lines={lines} />
      {(lede || children) && (
        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
          {lede && (
            <Reveal className="md:col-span-5 md:col-start-7" delay={0.25}>
              <div className="lede text-mocha">{lede}</div>
            </Reveal>
          )}
          {children}
        </div>
      )}
    </section>
  );
}
