import { img, type Photo } from "@/content/images";
import { site } from "@/content/site";
import { ArrowLink } from "./ArrowLink";
import { ParallaxImage } from "./Parallax";
import { MaskText, Reveal } from "./Reveal";

export function ClosingCTA({
  photo = img.floralsBallroom,
  eyebrow = "Now taking enquiries",
  lines = [
    <>Let&rsquo;s create</>,
    <em key="i">something special.</em>,
  ],
  text = "Tell us your date, your venue and the feeling you want your guests to walk into. We'll take it from there.",
}: {
  photo?: Photo;
  eyebrow?: string;
  lines?: React.ReactNode[];
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ivory" aria-label="Enquire">
      <ParallaxImage photo={photo} className="absolute inset-0 -z-10 opacity-55" sizes="100vw" strength={8} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/30 to-ink/80" />
      <div className="container-lux flex min-h-[85svh] flex-col items-center justify-center py-28 text-center">
        <Reveal>
          <p className="eyebrow text-ivory/70">{eyebrow}</p>
        </Reveal>
        <MaskText as="h2" className="display-xl mt-8" lines={lines} />
        <Reveal delay={0.2}>
          <p className="lede mx-auto mt-8 max-w-xl text-ivory/80">{text}</p>
          <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10">
            <ArrowLink href="/enquire" variant="solid" tone="light">
              Enquire about your wedding
            </ArrowLink>
            <a href={`mailto:${site.email}`} className="eyebrow link-underline pb-1 text-ivory/80">
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
