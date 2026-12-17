import type { Metadata } from "next";
import Image from "next/image";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About | CirroFlow Technologies",
  description:
    "CirroFlow Technologies is a web design and marketing company in Amherst, Ohio, founded by Christian Heckmann.",
};

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <main id="main-content">
        <PageHero
          title={"About CirroFlow Technologies"}
          lede="A web design and marketing company in Amherst, Ohio, serving small businesses across Northeast Ohio."
          photo={{
            src: "/assets/photos/lorain-lighthouse.jpg",
            alt: "Lorain Lighthouse on Lake Erie at sunset",
            position: "60% 60%",
          }}
        />
        <section className="about-section">
          <div className="container">
            <div className="about-grid">
              <div className="about-body">
                <p>
                  CirroFlow Technologies builds websites, manages SEO, and sets up call answering and automation for
                  small businesses.
                </p>
                <p>
                  Founder Christian Heckmann grew up in Lorain, attended Lorain County Community College, and graduated
                  from Ohio University with a double major in Strategic Leadership &amp; Management and Business
                  Analytics.
                </p>
                <p>
                  Before CirroFlow, Christian was a healthcare consultant in Chicago, helping hospitals implement new IT
                  systems such as Workday. Christian also helped public sector finance teams, including school
                  districts, implement auditing software that helps prevent fraud. Earlier roles include business
                  development for an IT company and work as a certified pharmacy technician.
                </p>
                <p>
                  CirroFlow also helps owners put AI to practical use, such as answering calls and following up on
                  quotes, without needing an IT department.
                </p>
              </div>
              <div className="about-side">
                <div className="founder-photo-frame">
                  <Image
                    src="/assets/founder-portrait.jpg"
                    alt="Christian Heckmann, founder of CirroFlow Technologies"
                    fill
                    sizes="(max-width: 900px) 100vw, 360px"
                    priority
                  />
                </div>
                <div className="founder-caption">
                  <span className="founder-name">Christian Heckmann</span>
                  <span className="founder-title">Founder, CirroFlow Technologies</span>
                </div>
              </div>
            </div>
            <div className="about-facts">
              <h2>How projects work</h2>
              <ul>
                <li>Fixed packages, not hourly billing</li>
                <li>Month-to-month billing, no long-term contract</li>
                <li>You own your Google Business Profile and analytics</li>
                <li>Larger projects scoped and quoted individually</li>
              </ul>
            </div>
          </div>
        </section>
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
