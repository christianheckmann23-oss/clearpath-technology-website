import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { PackagesSection, AddOnsSection } from "@/components/packages-section";

export const metadata: Metadata = {
  title: "Pricing | CirroFlow Technologies",
  description:
    "Website and marketing plans for small businesses: Foundation, Growth, and Accelerate. From $199 setup and $20/mo.",
};

export default function PackagesPage() {
  return (
    <>
      <SiteNav />
      <main id="main-content">
        <PageHero
          title="Plans and pricing"
          lede="Each plan has a one-time setup fee and a monthly fee. Cancel anytime."
          photo={{
            src: "/assets/amherst/town-hall.jpg",
            alt: "Amherst Town Hall, the sandstone building on South Main Street",
            position: "50% 30%",
          }}
        />
        <PackagesSection />
        <AddOnsSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
