import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Figtree, Gabarito } from "next/font/google";
import { HolidayBanner } from "@/components/holiday";
import { PhoneTapTracking } from "@/components/phone-tap-tracking";
import { holidayScript } from "@/lib/data/holiday";
import { site } from "@/lib/data/site";
import "./globals.css";

const gabarito = Gabarito({ subsets: ["latin"], variable: "--font-gabarito", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Web Design & SEO in Amherst, Ohio | CirroFlow Technologies",
  description:
    "Websites, SEO, and call answering for local businesses in Amherst and Lorain County. Plans from $199 setup and $20/mo, no contracts.",
  robots: "index, follow, max-image-preview:large",
  authors: [{ name: site.legalName }],
  alternates: {
    canonical: site.url,
  },
  icons: {
    icon: [{ url: "/assets/cirroflow-icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/assets/cirroflow-icon.png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Web design and marketing, made in Amherst, Ohio | CirroFlow",
    description:
      "Websites, SEO, and call answering for local businesses in Amherst and Lorain County. Plans from $199 setup and $20/mo, no contracts.",
    url: site.url,
    images: [
      {
        url: `${site.url}/assets/cirroflow-og.png`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web design and marketing, made in Amherst, Ohio | CirroFlow",
    description: "Websites, SEO, and call answering for local businesses in Amherst and Lorain County. Plans from $199 setup and $20/mo, no contracts.",
    images: [`${site.url}/assets/cirroflow-og.png`],
  },
  other: {
    "theme-color": "#0045D7",
  },
};

const ldJson = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.legalName,
      url: site.url,
      logo: `${site.url}/assets/cirroflow-icon.png`,
      email: site.email,
      telephone: site.phoneHref.replace("tel:", ""),
      description:
        "CirroFlow Technologies builds websites, SEO, AI search optimization, AI call agents, and automation for small businesses.",
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: site.name,
      url: site.url,
      image: `${site.url}/assets/cirroflow-og.png`,
      email: site.email,
      telephone: site.phoneHref.replace("tel:", ""),
      address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "US" },
      founder: { "@type": "Person", name: "Christian Heckmann" },
      sameAs: [site.facebook],
      areaServed: [
        { "@type": "City", name: "Amherst, Ohio" },
        ...site.counties.map((county) => ({ "@type": "AdministrativeArea", name: `${county} County, Ohio` })),
        { "@type": "Country", name: "United States" },
      ],
      priceRange: "$$",
      knowsAbout: [
        "Web Design",
        "Website Hosting",
        "SEO",
        "AI Search Optimization",
        "AI Call Agents",
        "AI Automations",
      ],
    },
  ],
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${gabarito.variable} ${figtree.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: holidayScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
        />
        <HolidayBanner />
        {children}
        <Analytics />
        {gaId && (
          <>
            <GoogleAnalytics gaId={gaId} />
            <PhoneTapTracking />
          </>
        )}
      </body>
    </html>
  );
}
