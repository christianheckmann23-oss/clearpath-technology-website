import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CtaSection } from "@/components/cta-section";
import { SetupFee } from "@/components/holiday";
import { ServiceHeroLight } from "@/components/service-hero-light";
import { WorksWith } from "@/components/works-with";
import { ServiceVisual } from "@/components/ui/service-visuals";
import { ServicesList } from "@/components/home/services-list";
import { AutomationWorkflowVisual } from "@/components/ui/automation-workflow-visual";
import { coreServices, getServiceBySlug } from "@/lib/data/services";
import { servicePageContent } from "@/lib/data/service-page-content";
import { packages } from "@/lib/data/packages";

/** Only these two services plug into third-party tools, so only they show the tool row. */
const INTEGRATION_SLUGS = new Set(["ai-call-agents", "ai-automations"]);

export function generateStaticParams() {
  return coreServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.name} in Amherst, Ohio | CirroFlow Technologies`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const content = service ? servicePageContent[service.slug] : undefined;
  if (!service || service.isAddOn || !content) notFound();

  const bundledPackages = packages.filter((pkg) => service.bundledIn.includes(pkg.slug));
  const otherServices = coreServices.filter((s) => s.slug !== service.slug);

  const visual = service.slug === "ai-automations" ? <AutomationWorkflowVisual /> : <ServiceVisual slug={service.slug} />;


  return (
    <>
      <SiteNav />
      <main id="main-content">
        <ServiceHeroLight
          title={content.title}
          description={content.description}
          visual={visual}
          serviceSlug={service.slug}
        />
        {INTEGRATION_SLUGS.has(service.slug) && <WorksWith />}
        <section className="service-detail-section">
          <div className="container">
            <div className="service-detail-grid">
              <div className="service-detail-body-stack">
                <h2>What&apos;s included</h2>
                <ul className="feature-list">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <Check size={22} strokeWidth={2.5} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="service-detail-sidebar">
                <h2>Included in</h2>
                <ul>
                  {bundledPackages.map((pkg) => (
                    <li key={pkg.slug}>
                      <a href="/packages">
                        <span>
                          {pkg.name} <span className="service-sidebar-price"><SetupFee amount={pkg.setupFee} /> setup, ${pkg.monthly}/mo</span>
                        </span>
                        <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <a href="/#services" className="service-sidebar-viewall">
                  View all services <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="section section-tint more-services" aria-labelledby="more-services-heading">
          <div className="container">
            <h2 id="more-services-heading">Other services</h2>
            <ServicesList services={otherServices} />
          </div>
        </section>
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
