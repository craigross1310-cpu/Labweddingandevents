import Link from "next/link";
import { ArrowLink } from "@/components/ArrowLink";

export default function NotFound() {
  return (
    <section className="container-lux flex min-h-[80svh] flex-col items-start justify-center pb-24 pt-40">
      <p className="eyebrow text-taupe">Page not found</p>
      <h1 className="display-xl mt-8">
        This aisle <em>leads nowhere.</em>
      </h1>
      <p className="lede mt-8 max-w-md text-mocha">
        The page you were looking for has moved or no longer exists. Let&rsquo;s get you back to somewhere beautiful.
      </p>
      <div className="mt-12 flex flex-wrap gap-x-10 gap-y-6">
        <ArrowLink href="/" variant="solid">
          Back to home
        </ArrowLink>
        <Link href="/weddings" className="eyebrow link-underline self-center pb-1">
          See our weddings
        </Link>
      </div>
    </section>
  );
}
