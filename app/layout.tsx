import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, Luckiest_Guy } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Chatbot } from "@/components/Chatbot";
import { GridPulse } from "@/components/GridPulse";
import { SmoothScroll } from "@/components/SmoothScroll";
import { company, founder, indexable, socials } from "@/lib/data";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const dm = DM_Sans({ variable: "--font-dm", subsets: ["latin"] });
// comic lettering (closest match to landing-bg): the opener's bark sign and the spin wheel
const comic = Luckiest_Guy({ weight: "400", variable: "--font-comic", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: "Arrey Waah Entertainment", template: "%s | Arrey Waah" },
  description: company.description,
  alternates: { canonical: "./" },
  robots: indexable ? undefined : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: "en_IN",
    url: "./",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Arrey Waah owl mascot: ad films, music videos, content" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og.jpg"] },
};

const org = `${company.url}/#organization`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": org,
      name: company.name,
      alternateName: company.short,
      url: company.url,
      logo: `${company.url}/images/brand/wordmark.png`,
      description: company.description,
      sameAs: socials.map((s) => s.url),
      founder: { "@type": "Person", name: founder.name, jobTitle: founder.role },
    },
    { "@type": "WebSite", "@id": `${company.url}/#website`, url: company.url, name: company.name, publisher: { "@id": org } },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${dm.variable} ${comic.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <GridPulse />
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}
