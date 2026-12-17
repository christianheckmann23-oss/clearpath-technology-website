import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { Check } from "lucide-react";
import { getCaseStudyBySlug } from "@/lib/data/case-studies";

const SLUG = "apex-strength-club";

export const metadata: Metadata = {
  title: "Apex Strength Club Case Study | CirroFlow Technologies",
  description:
    "How CirroFlow built a premium website and local search presence for Apex Strength Club, a 24/7 gym in Vermilion, OH, before the doors opened.",
};

export default function ApexCaseStudyPage() {
  const caseStudy = getCaseStudyBySlug(SLUG);
  if (!caseStudy) notFound();

  return (
    <>
      <SiteNav />
      <main id="main-content">
        <PageHero
          eyebrow="General Business Case Study"
          title={"Website and local SEO for a new gym"}
          lede={`${caseStudy.clientName}${caseStudy.clientLocation ? ` · ${caseStudy.clientLocation}` : ""}`}
          visual={
            caseStudy.cardImage ? (
              <Image
                src={caseStudy.cardImage}
                alt={`${caseStudy.clientName} website shown across desktop, tablet, and phone`}
                width={1672}
                height={941}
                sizes="(max-width: 980px) 100vw, 640px"
                priority
                style={{ width: "100%", height: "auto", borderRadius: "12px" }}
              />
            ) : undefined
          }
        />
        <section className="case-detail-section">
          <div className="container">
            <div className="case-grid">
              <div>
                <p className="case-client-name">The Challenge</p>
                <p className="case-text">
                  {caseStudy.clientUrl ? (
                    <a
                      href={caseStudy.clientUrl}
                      target="_blank"
                      rel="noopener"
                      style={{ color: "inherit", fontWeight: 700, textDecoration: "underline", textUnderlineOffset: "3px" }}
                    >
                      {caseStudy.clientName}
                    </a>
                  ) : (
                    caseStudy.clientName
                  )}{" "}
                  {caseStudy.challenge}
                </p>
                <p className="case-client-name" style={{ marginTop: "32px" }}>The Solution</p>
                <p className="case-text">{caseStudy.solution}</p>
              </div>
              <div>
                <p className="case-client-name">What Was Delivered</p>
                <ul className="feature-list" style={{ marginTop: 16 }}>
                  {caseStudy.deliverables?.map((item) => (
                    <li key={item}>
                      <Check size={22} strokeWidth={2.5} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
