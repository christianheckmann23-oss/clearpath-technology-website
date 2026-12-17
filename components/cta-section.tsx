import { TrackedLink } from "@/components/ui/tracked-link";
import { CloudPhoto } from "@/components/cloud-photo";
import { site } from "@/lib/data/site";
import { AnalyticsEvent } from "@/lib/analytics";

export function CtaSection() {
  return (
    <section className="cta-section on-blue has-cloud-photo" id="contact">
      <div className="container">
        <h2>Request a free website audit</h2>
        <p>
          The audit covers your website and Google presence. You receive a written plan with recommendations.
        </p>
        <div className="btn-row">
          <TrackedLink
            href="/contact"
            className="btn-solid"
            event={AnalyticsEvent.ContactCtaClick}
            properties={{ location: "cta_section" }}
          >
            Request an audit
          </TrackedLink>
          <TrackedLink
            href={site.phoneHref}
            className="btn-ghost"
            event={AnalyticsEvent.PhoneClick}
            properties={{ location: "cta_section" }}
          >
            Call {site.phone}
          </TrackedLink>
        </div>
      </div>
      <CloudPhoto src="/assets/photos/lakeview-park.jpg" alt="Lakeview Park beach on Lake Erie in Lorain, Ohio" position="50% 62%" />
    </section>
  );
}
