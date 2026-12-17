import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CtaSection } from "@/components/cta-section";
import { RecentWork } from "@/components/home/recent-work";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Our Work | CirroFlow Technologies",
  description:
    "Websites and SEO projects by CirroFlow Technologies for Ohio businesses, including Just Windows USA in Mentor and Apex Strength Club in Vermilion.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <SiteNav />
      <main id="main-content">
        <PageHero
          title="Our work"
          lede="Website and SEO projects for Ohio businesses."
          photo={{
            src: "/assets/photos/notes-at-laptop.jpg",
            alt: "Person taking notes beside a laptop showing a website",
            position: "50% 45%",
          }}
        />
        <RecentWork />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
