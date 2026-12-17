import { SetupFee } from "@/components/holiday";
import { packages, addOns, scalesNote } from "@/lib/data/packages";
import { TrackedLink } from "@/components/ui/tracked-link";
import { AnalyticsEvent } from "@/lib/analytics";

export function PackagesSection() {
  return (
    <section className="pricing-section">
      <div className="container">
        <p className="holiday-note holiday-only">
          Holiday special: 50% off setup fees through December 31, 2026. Monthly fees stay the same.
        </p>
        <div className="pricing-grid">
          {packages.map((pkg) => (
            <div key={pkg.slug} className={`pricing-card${pkg.highlight ? " highlight" : ""}`}>
              {pkg.highlight && <span className="pricing-badge">Recommended</span>}
              <div className="pricing-card-head">
                <h2 className="pricing-name">{pkg.name}</h2>
                <p className="pricing-tagline">{pkg.tagline}</p>
              </div>
              <div className="pricing-card-body">
                <div className="pricing-cost">
                  <span className="setup"><SetupFee amount={pkg.setupFee} /></span>
                  <span className="monthly">setup, then ${pkg.monthly}/mo</span>
                </div>
                <ul className="pricing-included">
                  {pkg.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <TrackedLink
                  href="/contact"
                  className="pricing-cta"
                  event={AnalyticsEvent.ContactCtaClick}
                  properties={{ location: "packages", tier: pkg.name }}
                >
                  Ask about {pkg.name}
                </TrackedLink>
              </div>
            </div>
          ))}
        </div>
        <p className="pricing-scales-note">{scalesNote}</p>
      </div>
    </section>
  );
}

export function AddOnsSection() {
  return (
    <section className="addons-section">
      <div className="container">
        <h2>Add-ons</h2>
        <div className="addons-grid">
          {addOns.map((addOn) => (
            <div key={addOn.slug} className="addon-card">
              <h3 className="addon-name">{addOn.name}</h3>
              <div className="addon-pricing">{addOn.pricing}</div>
              <p className="addon-desc">{addOn.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
