import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { FaqAccordion } from "@/components/faq-accordion";
import { FAQS } from "@/lib/data/faqs";

export const metadata: Metadata = {
  title: "FAQ | CirroFlow Technologies",
  description: "Common questions about packages, pricing, timelines, and how AI Search Optimization differs from traditional SEO.",
};

const faqLdJson = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLdJson) }} />
      <SiteNav />
      <main id="main-content">
        <PageHero
          title={"Frequently asked questions"}
          lede="For anything not covered here, call or send a message."
          photo={{
            src: "/assets/photos/cafe-laptop.jpg",
            alt: "Smiling woman using a laptop in a cafe",
            position: "60% 60%",
          }}
        />
        <FaqAccordion />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
