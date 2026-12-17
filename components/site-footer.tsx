import { MapPin } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { TrackedLink } from "@/components/ui/tracked-link";
import { coreServices } from "@/lib/data/services";
import { site } from "@/lib/data/site";
import { AnalyticsEvent } from "@/lib/analytics";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a href="/" className="nav-logo" aria-label="CirroFlow Technologies home">
              <BrandLogo onDark />
            </a>
            <p className="footer-brand-desc">
              Websites and marketing for local businesses, from Amherst, Ohio.
            </p>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {coreServices.map((service) => (
                <li key={service.slug}>
                  <a href={`/services/${service.slug}`}>{service.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/case-studies">Our work</a></li>
              <li><a href="/packages">Pricing</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h2>Get in touch</h2>
            <ul>
              <li>{site.city}, Ohio</li>
              <li>
                <TrackedLink href={site.phoneHref} event={AnalyticsEvent.PhoneClick} properties={{ location: "footer" }}>
                  {site.phone}
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href={`mailto:${site.email}`}
                  event={AnalyticsEvent.EmailClick}
                  properties={{ location: "footer" }}
                >
                  {site.email}
                </TrackedLink>
              </li>
              <li><a href={site.facebook} target="_blank" rel="noopener">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-areas">
          <h2>Areas Supported</h2>
          <ul>
            {site.counties.map((county) => (
              <li key={county}>{county} County</li>
            ))}
          </ul>
          <a href={site.mapHref} target="_blank" rel="noopener" className="footer-map">
            <MapPin size={18} aria-hidden="true" />
            View Northeast Ohio on Google Maps
          </a>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 {site.legalName}. <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> ·{" "}
            <a href="/cookies">Cookies</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
