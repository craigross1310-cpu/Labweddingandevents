import Image from "next/image";
import { img, type Photo } from "@/content/images";
import { Drift } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";

function Tag({ n, label, className = "" }: { n: string; label: string; className?: string }) {
  return (
    <span
      className={`eyebrow pointer-events-none absolute z-10 flex items-center gap-2 whitespace-nowrap bg-ivory/95 px-2.5 py-1.5 text-[0.58rem] text-espresso shadow-sm md:text-[0.62rem] ${className}`}
    >
      <span className="text-champagne">{n}</span>
      {label}
    </span>
  );
}

function Framed({
  photo,
  sizes,
  shape,
  position = "object-center",
  className = "",
}: {
  photo: Photo;
  sizes: string;
  shape: string;
  position?: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-cream ${shape} ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} placeholder="blur" className={`object-cover ${position}`} />
    </div>
  );
}

/**
 * Editorial collage for the home introduction: the four things the headline names
 * (the founders, welcome signs, aisles and finishing touches), layered like a magazine spread.
 */
export function IntroCollage() {
  return (
    <figure className="relative mx-auto aspect-[10/11] w-full max-w-[34rem]" aria-label="Leah and Bronte, and a selection of LAB's styling">
      {/* fine-line arch drawn behind the composition */}
      <span aria-hidden className="arch absolute left-[14%] top-[2%] h-[86%] w-[62%] border border-b-0 hairline" />

      {/* 02 — the aisle (main) */}
      <Reveal className="absolute left-[20%] top-[7%] w-[56%]" y={40}>
        <Framed photo={img.drapeArch} sizes="(min-width: 768px) 22vw, 56vw" shape="arch aspect-[3/4]" />
        <Tag n="02" label="Aisles" className="bottom-3 left-3" />
      </Reveal>

      {/* 01 — the founders */}
      <Reveal className="absolute left-0 top-0 z-20 w-[34%]" delay={0.15}>
        <Drift distance={18}>
          <Framed
            photo={img.leahBronte}
            sizes="(min-width: 768px) 14vw, 34vw"
            shape="arch aspect-[3/4]"
            position="object-[50%_78%]"
            className="border-[5px] border-ivory shadow-[0_18px_40px_-18px_rgba(43,33,28,0.45)] md:border-[7px]"
          />
          <Tag n="01" label="Leah & Bronte" className="-bottom-3 left-2" />
        </Drift>
      </Reveal>

      {/* 03 — welcome signs */}
      <Reveal className="absolute right-0 top-[34%] z-20 w-[36%]" delay={0.25}>
        <Drift distance={-26}>
          <div className="rotate-[2.5deg]">
            <Framed
              photo={img.autumnMirror}
              sizes="(min-width: 768px) 14vw, 36vw"
              shape="aspect-[3/4]"
              className="border-[5px] border-ivory shadow-[0_18px_40px_-18px_rgba(43,33,28,0.45)] md:border-[7px]"
            />
          </div>
          <Tag n="03" label="Welcome signs" className="-bottom-3 right-0" />
        </Drift>
      </Reveal>

      {/* 04 — finishing touches */}
      <Reveal className="absolute bottom-0 left-[6%] z-30 w-[30%]" delay={0.35}>
        <Drift distance={12}>
          <Framed
            photo={img.namePlace}
            sizes="(min-width: 768px) 12vw, 30vw"
            shape="aspect-square rounded-full"
            className="border-[5px] border-ivory shadow-[0_18px_40px_-18px_rgba(43,33,28,0.45)] md:border-[7px]"
          />
          <Tag n="04" label="Finishing touches" className="-bottom-2 left-0" />
        </Drift>
      </Reveal>

      {/* script flourish */}
      <Reveal className="absolute bottom-[3%] right-[4%] z-10" delay={0.45}>
        <span aria-hidden className="font-script text-[clamp(2rem,9vw,3.4rem)] leading-none text-champagne">
          Est. 2020
        </span>
      </Reveal>
    </figure>
  );
}
