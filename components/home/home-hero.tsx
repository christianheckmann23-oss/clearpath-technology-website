import Image from "next/image";
import { HolidaySnow } from "@/components/holiday";
import { TrackedLink } from "@/components/ui/tracked-link";
import { site } from "@/lib/data/site";
import { AnalyticsEvent } from "@/lib/analytics";

/** Downtown Amherst framed by the cloud from the CirroFlow logo. The
    clip path is drawn on an 887x548 grid, then scaled to the photo box. */
export function HomeHero() {
  return (
    <section className="home-hero on-blue">
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs>
          <clipPath id="hero-cloud" clipPathUnits="objectBoundingBox">
            <circle cx="249" cy="247" r="132" transform="scale(0.0011274 0.0018248)" />
            <circle cx="479" cy="207" r="207" transform="scale(0.0011274 0.0018248)" />
            <circle cx="713" cy="374" r="174" transform="scale(0.0011274 0.0018248)" />
            <circle cx="162" cy="386" r="162" transform="scale(0.0011274 0.0018248)" />
            <rect x="162" y="250" width="551" height="298" transform="scale(0.0011274 0.0018248)" />
          </clipPath>
        </defs>
      </svg>
      <HolidaySnow />
      <div className="container home-hero-grid">
        <div>
          <h1>Web design and marketing in Amherst, Ohio</h1>
          <p className="home-hero-lede">
            Websites, SEO, and call answering for small businesses across Lorain County and Northeast Ohio.
          </p>
          <div className="btn-row">
            <TrackedLink
              href="/contact"
              className="btn-solid"
              event={AnalyticsEvent.ContactCtaClick}
              properties={{ location: "hero" }}
            >
              Get a free website audit
            </TrackedLink>
            <TrackedLink
              href={site.phoneHref}
              className="btn-ghost"
              event={AnalyticsEvent.PhoneClick}
              properties={{ location: "hero" }}
            >
              Call {site.phone}
            </TrackedLink>
          </div>
        </div>
        <div className="hero-cloud">
          <div className="hero-cloud-photo">
            <Image
              src="/assets/amherst/park-avenue.jpg"
              alt="Brick storefronts along Park Avenue in downtown Amherst, Ohio"
              fill
              priority
              sizes="(max-width: 980px) 100vw, 760px"
              style={{ objectPosition: "50% 60%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
