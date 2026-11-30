import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MaskText, Reveal, RevealFrame } from "@/components/Reveal";
import { ClosingCTA } from "@/components/ClosingCTA";
import { articles, getArticle, type Block } from "@/content/journal";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/journal/${a.slug}` },
    openGraph: { type: "article", images: [{ url: a.cover.src.src, width: a.cover.src.width, height: a.cover.src.height }] },
  };
}

function BlockView({ block, first }: { block: Block; first: boolean }) {
  switch (block.type) {
    case "p":
      return (
        <p
          className={`text-[1.075rem] leading-[1.85] text-mocha ${
            first
              ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[4.6rem] first-letter:leading-[0.8] first-letter:text-espresso"
              : ""
          }`}
        >
          {block.text}
        </p>
      );
    case "h":
      return <h2 className="display-sm pt-6">{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="my-6 border-y hairline py-10 text-center lg:-mx-16">
          <p className="display-sm italic">&ldquo;{block.text}&rdquo;</p>
        </blockquote>
      );
    case "list":
      return (
        <ul className="grid gap-3 border-l border-champagne/60 pl-6">
          {block.items.map((it) => (
            <li key={it} className="font-display text-xl leading-snug">
              {it}
            </li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure className="my-6 lg:-mx-24">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={block.photo.src} alt={block.photo.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
          </div>
          {block.caption && <figcaption className="mt-3 text-sm italic text-taupe">{block.caption}</figcaption>}
        </figure>
      );
  }
}

export default async function ArticlePage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const firstP = article.body.findIndex((b) => b.type === "p");

  return (
    <>
      <article>
        <header className="container-lux pb-14 pt-36 text-center md:pt-44">
          <Reveal>
            <Link href="/journal" className="eyebrow link-underline text-taupe">
              ← The journal
            </Link>
            <p className="eyebrow mt-10 text-taupe">
              {article.category} · {article.readTime}
            </p>
          </Reveal>
          <MaskText
            as="h1"
            immediate
            delay={0.1}
            className="display-lg mx-auto mt-6 max-w-5xl"
            lines={[article.title]}
          />
          <Reveal delay={0.25}>
            <p className="lede mx-auto mt-8 max-w-2xl text-mocha">{article.excerpt}</p>
          </Reveal>
        </header>

        <div className="container-lux">
          <RevealFrame immediate delay={0.2} className="relative mx-auto aspect-[16/10] w-full max-w-6xl md:aspect-[16/8]">
            <Image
              src={article.cover.src}
              alt={article.cover.alt}
              fill
              priority
              sizes="(min-width: 1200px) 1150px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </RevealFrame>
        </div>

        <div className="container-lux">
          <div className="mx-auto grid max-w-[40rem] gap-7 py-20 md:py-28">
            {article.body.map((b, i) => (
              <BlockView key={i} block={b} first={i === firstP} />
            ))}
            <p className="eyebrow mt-8 border-t hairline pt-8 text-taupe">Written by the LAB Weddings &amp; Events team</p>
          </div>
        </div>
      </article>

      <section className="border-t hairline bg-paper py-24 md:py-32" aria-labelledby="more-heading">
        <div className="container-lux">
          <h2 id="more-heading" className="display-md">
            More from <em>the journal</em>
          </h2>
          <div className="mt-14 grid gap-14 md:grid-cols-3 md:gap-6">
            {related.map((a) => (
              <Link key={a.slug} href={`/journal/${a.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={a.cover.src}
                    alt={a.cover.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-105"
                  />
                </div>
                <p className="eyebrow mt-5 text-taupe">{a.category}</p>
                <h3 className="mt-2 font-display text-2xl leading-snug transition-[font-style] group-hover:italic">{a.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA photo={article.cover} />
    </>
  );
}
