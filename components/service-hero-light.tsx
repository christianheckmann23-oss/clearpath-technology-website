import type { ReactNode } from "react";
import { TrackedLink } from "@/components/ui/tracked-link";
import { site } from "@/lib/data/site";
import { AnalyticsEvent } from "@/lib/analytics";

interface ServiceHeroLightProps {
  title: string;
  description: string;
  visual: ReactNode;
  serviceSlug: string;
}

/** Opening section for service detail pages. */
export function ServiceHeroLight({
  title,
  description,
  visual,
  serviceSlug,
}: ServiceHeroLightProps) {
  return (
    <section className="service-hero-light">
      <div className="container service-hero-light-grid">
        <div>
          <h1 className="service-hero-light-title">
            {title}
          </h1>
          <p className="service-hero-light-desc">{description}</p>
          <div className="btn-row">
            <TrackedLink
              href="/contact"
              className="btn-solid"
              event={AnalyticsEvent.ContactCtaClick}
              properties={{ location: "service_hero", service: serviceSlug }}
            >
              Get a free audit
            </TrackedLink>
            <TrackedLink
              href={site.phoneHref}
              className="btn-ghost"
              event={AnalyticsEvent.PhoneClick}
              properties={{ location: "service_hero", service: serviceSlug }}
            >
              Call {site.phone}
            </TrackedLink>
          </div>
        </div>
        <div className="service-hero-light-visual">{visual}</div>
      </div>
    </section>
  );
}
