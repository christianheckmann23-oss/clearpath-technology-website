import Image from "next/image";
import { Check } from "lucide-react";

/** Every promise here is a real business commitment, so keep it factual. */
const PROMISES = [
  "Direct contact with the founder",
  "Pricing agreed before work starts",
  "No long-term contract",
  "Revisions until you approve the site",
];

export function FounderSection() {
  return (
    <section className="section" id="founder">
      <div className="container founder-grid">
        <figure className="founder-portrait">
          <Image
            src="/assets/founder-portrait.jpg"
            alt="Christian Heckmann"
            width={980}
            height={1225}
            sizes="340px"
          />
          <figcaption>
            <strong>Christian Heckmann</strong>
            <br />
            Founder, CirroFlow Technologies
          </figcaption>
        </figure>
        <div className="founder-copy">
          <h2>About CirroFlow</h2>
          <p>
            Christian Heckmann grew up in Lorain. Before starting CirroFlow, Christian helped hospitals implement IT
            systems such as Workday and helped school districts implement auditing software.
          </p>
          <p>
            CirroFlow builds the website, hosts it, and stays on to maintain it.{" "}
            <a href="/about" className="text-link">Read more</a>
          </p>
          <ul className="promise-list">
            {PROMISES.map((promise) => (
              <li key={promise}>
                <Check size={20} strokeWidth={2.5} aria-hidden="true" />
                {promise}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
