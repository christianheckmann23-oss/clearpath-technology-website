import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { HomeHero } from "@/components/home/home-hero";
import { RecentWork } from "@/components/home/recent-work";
import { ServicesSection } from "@/components/home/services-list";
import { HometownSection } from "@/components/home/hometown-section";
import { FounderSection } from "@/components/founder-section";
import { PriceSummary } from "@/components/home/price-summary";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";
import { baseOpenGraph, baseTwitter } from "@/lib/data/social";

const shareText = {
  title: "Web design and marketing, made in Amherst, Ohio | CirroFlow",
  description:
    "Websites, SEO, and call answering for local businesses in Amherst and Lorain County. Plans from $199 setup and $20/mo, no contracts.",
};

export const metadata: Metadata = {
  openGraph: { ...baseOpenGraph, ...shareText },
  twitter: { ...baseTwitter, ...shareText },
};

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main-content">
        <HomeHero />
        <RecentWork overlap />
        <ServicesSection />
        <HometownSection />
        <FounderSection />
        <PriceSummary />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
