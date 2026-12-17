import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { coreServices, type Service } from "@/lib/data/services";

export function ServicesList({ services = coreServices }: { services?: Service[] }) {
  return (
    <ul className="help-list">
      {services.map((service) => (
        <li key={service.slug}>
          <a href={`/services/${service.slug}`}>
            <h3>{service.name}</h3>
            <p>{service.shortDesc}</p>
            <ArrowRight size={24} aria-hidden="true" style={{ gridColumn: 2, gridRow: "1 / span 2" }} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ServicesSection() {
  return (
    <section className="section section-tint" id="services">
      <div className="container help-grid help-grid-photo">
        <div className="help-intro">
          <h2>Services</h2>
          <p>
            Every service is included in one or more monthly plans.
          </p>
          <a href="/packages" className="text-link">Compare plans</a>
          <div className="help-photo">
            <Image
              src="/assets/photos/coffee-shop-crew.jpg"
              alt="Baristas working behind the counter of a coffee shop"
              fill
              sizes="(max-width: 860px) 100vw, 480px"
            />
          </div>
        </div>
        <ServicesList />
      </div>
    </section>
  );
}
