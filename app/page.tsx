import { SiteNav } from "@/components/site-nav";
import { HomeHero } from "@/components/home/home-hero";
import { RecentWork } from "@/components/home/recent-work";
import { ServicesSection } from "@/components/home/services-list";
import { HometownSection } from "@/components/home/hometown-section";
import { FounderSection } from "@/components/founder-section";
import { PriceSummary } from "@/components/home/price-summary";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";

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
