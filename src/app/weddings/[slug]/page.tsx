import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MaskText, Reveal, RevealFrame } from "@/components/Reveal";
import { StoryGallery } from "@/components/Gallery";
import { AfterDarkVideo } from "@/components/AfterDarkVideo";
import { ArrowLink } from "@/components/ArrowLink";
import { ClosingCTA } from "@/components/ClosingCTA";
import { getStory, stories } from "@/content/stories";

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/weddings/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return {
    title: `${story.title} — ${story.kicker}`,
    description: story.intro,
    alternates: { canonical: `/weddings/${story.slug}` },
    openGraph: { images: [{ url: story.cover.src.src, width: story.cover.src.width, height: story.cover.src.height }] },
  };
}

export default async function StoryPage({ params }: PageProps<"/weddings/[slug]">) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();
  const idx = stories.findIndex((s) => s.slug === story.slug);
  const next = stories[(idx + 1) % stories.length];

  return (
    <>
      <article>
        {/* Hero */}
        <header className="container-lux grid items-end gap-12 pb-20 pt-32 md:grid-cols-12 md:gap-6 md:pb-28 md:pt-40">
          <div className="md:col-span-6">
            <Reveal>
              <Link href="/weddings" className="eyebrow link-underline text-taupe">
                ← All stories
              </Link>
              <p className="eyebrow mt-10 text-taupe">
                No. {story.number} · {story.type}
              </p>
            </Reveal>
            <MaskText as="h1" immediate delay={0.1} className="display-xl mt-6" lines={[story.title]} />
            <Reveal delay={0.3}>
              <p className="mt-6 font-display text-2xl italic text-mocha">{story.kicker}</p>
              <dl className="mt-12 grid gap-8 border-t hairline pt-8 sm:grid-cols-2">
                <div>
                  <dt className="eyebrow text-taupe">Palette</dt>
                  <dd className="mt-3 font-display text-lg leading-relaxed">{story.palette.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-taupe">Styled by LAB</dt>
                  <dd>
                    <ul className="mt-3 grid gap-1.5 text-[0.95rem] text-mocha">
                      {story.styled.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <RevealFrame immediate delay={0.15} className="arch relative aspect-[4/5] w-full">
              <Image
                src={story.cover.src}
                alt={story.cover.alt}
                fill
                priority
                sizes="(min-width: 768px) 42vw, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </RevealFrame>
          </div>
        </header>

        {/* Narrative */}
        <section className="border-t hairline bg-paper py-24 md:py-36">
          <div className="container-lux grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-7">
              <p className="display-sm">{story.intro}</p>
            </Reveal>
            <div className="grid gap-6 md:col-span-4 md:col-start-9 md:mt-3">
              {story.body.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="leading-relaxed text-mocha">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {story.video && (
          <section className="bg-ink py-24 text-ivory grain md:py-32" aria-label="Film">
            <div className="container-lux grid items-center gap-12 md:grid-cols-12">
              <Reveal className="md:col-span-4 md:col-start-2">
                <p className="eyebrow text-champagne">The film</p>
                <p className="display-md mt-6">
                  Walk in <em>with the guests</em>
                </p>
                <p className="mt-6 max-w-sm leading-relaxed text-ivory/70">
                  From the candle-lined corridor to the &ldquo;Engaged&rdquo; neon — sixteen seconds inside the night.
                </p>
              </Reveal>
              <Reveal className="md:col-span-4 md:col-start-8" delay={0.1}>
                <AfterDarkVideo
                  mp4={story.video.mp4}
                  webm={story.video.webm}
                  poster={story.video.poster}
                  label={`Film of ${story.title}`}
                  className="mx-auto aspect-[9/15] w-full max-w-sm"
                />
              </Reveal>
            </div>
          </section>
        )}

        {/* Gallery */}
        <section className="container-lux py-24 md:py-36" aria-label="Photographs">
          <StoryGallery photos={story.gallery} />
        </section>
      </article>

      {/* Next story */}
      <section className="border-t hairline" aria-label="Next story">
        <Link href={`/weddings/${next.slug}`} className="group container-lux grid items-center gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <p className="eyebrow text-taupe">Next story · No. {next.number}</p>
            <p className="display-lg mt-6 transition-[font-style] group-hover:italic">{next.title}</p>
            <p className="mt-4 font-display text-xl italic text-mocha">{next.kicker}</p>
            <span className="eyebrow mt-8 inline-flex items-center gap-4">
              <span className="link-underline pb-1">Continue</span>
              <span aria-hidden>→</span>
            </span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden md:col-span-5">
            <Image
              src={next.cover.src}
              alt={next.cover.alt}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover transition-transform duration-[1.8s] ease-[var(--ease-lux)] group-hover:scale-105"
            />
          </div>
        </Link>
        <div className="container-lux pb-16">
          <ArrowLink href="/weddings">Back to all stories</ArrowLink>
        </div>
      </section>

      <ClosingCTA photo={story.cover} lines={["Love this look?", <em key="i">Let&rsquo;s make it yours.</em>]} />
    </>
  );
}
