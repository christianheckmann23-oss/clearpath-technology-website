import type { Metadata } from "next";
import Image from "next/image";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { HeroForm } from "@/components/hero-form";
import { TrackedLink } from "@/components/ui/tracked-link";
import { site } from "@/lib/data/site";
import { AnalyticsEvent } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Contact | CirroFlow Technologies",
  description: "Contact CirroFlow Technologies in Amherst, Ohio. Free website audit, no commitment.",
};

export default function ContactPage() {
  return (
    <>
      <SiteNav />
      <main id="main-content">
        <section className="contact-section">
          <div className="container contact-grid">
            <div className="contact-info">
              <h1>Contact CirroFlow</h1>
              <p>
                Call, email, or fill out the form. A first call takes about 30 minutes and covers your current website,
                how leads reach you today, and which plan fits, if any.
              </p>
              <div className="contact-info-rows">
                <div className="contact-info-row">
                  <span>Phone</span>
                  <TrackedLink
                    href={site.phoneHref}
                    event={AnalyticsEvent.PhoneClick}
                    properties={{ location: "contact_page" }}
                  >
                    {site.phone}
                  </TrackedLink>
                </div>
                <div className="contact-info-row">
                  <span>Based in</span>
                  <strong>{site.city}, Ohio</strong>
                </div>
                <div className="contact-info-row">
                  <span>Email</span>
                  <TrackedLink
                    href={`mailto:${site.email}`}
                    event={AnalyticsEvent.EmailClick}
                    properties={{ location: "contact_page" }}
                  >
                    {site.email}
                  </TrackedLink>
                </div>
              </div>
              <div className="contact-photo">
                <Image
                  src="/assets/photos/meeting-table.jpg"
                  alt="Two people meeting over coffee with notes and a tablet"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 640px"
                />
              </div>
            </div>
            <div className="contact-form-card">
              <HeroForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
