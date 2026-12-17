import { SetupFee } from "@/components/holiday";
import { packages, scalesNote } from "@/lib/data/packages";

export function PriceSummary() {
  return (
    <section className="section section-tint" id="pricing">
      <div className="container">
        <h2>Pricing</h2>
        <p className="section-intro">Each plan has a one-time setup fee and a monthly fee.</p>
        <div className="price-rows">
          {packages.map((pkg) => (
            <div className="price-row" key={pkg.slug}>
              <h3>{pkg.name}</h3>
              <p>{pkg.tagline}</p>
              <strong>
                <SetupFee amount={pkg.setupFee} /> setup, then ${pkg.monthly}/mo
              </strong>
            </div>
          ))}
        </div>
        <p className="price-foot">
          {scalesNote} <a href="/packages" className="text-link">Compare what&apos;s included</a>
        </p>
      </div>
    </section>
  );
}
