import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { indexable, site } from "@/content/site";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const script = Mrs_Saint_Delafield({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "LAB Weddings & Events — Wedding Décor, Styling & Planning in Glasgow",
    template: "%s — LAB Weddings & Events",
  },
  description: site.description,
  keywords: [
    "wedding décor Glasgow",
    "wedding styling Scotland",
    "wedding planner Glasgow",
    "welcome signs",
    "seating plans",
    "wedding backdrops",
    "engagement party décor",
    "hen party décor",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: "LAB Weddings & Events",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f5efe7",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  email: site.email,
  url: site.url,
  foundingDate: String(site.founded),
  founder: [
    { "@type": "Person", name: "Leah" },
    { "@type": "Person", name: "Bronte" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Glasgow", addressCountry: "GB" },
  sameAs: [site.social.instagram.url, site.social.facebook.url, site.social.tiktok.url],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${bodoni.variable} ${jost.variable} ${script.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
