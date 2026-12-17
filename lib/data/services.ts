import type { PackageTierSlug } from "./packages";

export type ServiceCategory = "website" | "growth" | "automation";

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDesc: string;
  /** 3-4 concrete "what you get" bullets for the service detail page body */
  features: string[];
  tags: string[];
  bundledIn: PackageTierSlug[];
  isAddOn?: boolean;
  addOnPricing?: string;
}

export const services: Service[] = [
  {
    slug: "web-design",
    name: "Web Design",
    category: "website",
    shortDesc: "Mobile-friendly websites with quote forms and tap-to-call.",
    features: [
      "Custom design on Growth and Accelerate",
      "Built for phones first",
      "Quote forms and tap-to-call",
      "Fast page loads",
    ],
    tags: ["Custom Design", "Mobile-First", "Fast Load", "Conversion-Focused"],
    bundledIn: ["foundation", "growth", "accelerate"],
  },
  {
    slug: "website-hosting",
    name: "Website Hosting",
    category: "website",
    shortDesc: "Hosting, security, backups, and monitoring.",
    features: [
      "Round-the-clock uptime monitoring",
      "SSL on every page",
      "Automatic backups",
      "Included in every plan, on one bill",
    ],
    tags: ["Uptime Monitoring", "SSL", "Backups", "Security"],
    bundledIn: ["foundation", "growth", "accelerate"],
  },
  {
    slug: "seo",
    name: "SEO",
    category: "growth",
    shortDesc: "Better rankings on Google Search and Maps.",
    features: [
      "A full technical audit",
      "Fixes to the pages that bring in leads",
      "Local SEO for \"near me\" searches",
      "A monthly rankings report",
    ],
    tags: ["Technical SEO", "On-Page SEO", "Local SEO", "Search Console"],
    bundledIn: ["foundation", "growth", "accelerate"],
  },
  {
    slug: "ai-search-optimization",
    name: "AI Search Optimization",
    category: "growth",
    shortDesc: "Visibility in ChatGPT, Google AI Overviews, and Perplexity.",
    features: [
      "Content that AI tools can read and cite",
      "Tracking across ChatGPT, Google AI, and Perplexity",
      "Help building reviews and reputation",
    ],
    tags: ["GEO", "ChatGPT", "Google AI Overviews", "Perplexity"],
    bundledIn: ["growth", "accelerate"],
  },
  {
    slug: "ai-call-agents",
    name: "AI Call Agents & Receptionists",
    category: "automation",
    shortDesc: "A virtual receptionist that answers calls 24/7.",
    features: [
      "Coverage on nights, weekends, and holidays",
      "Name, number, and job details captured",
      "Each lead sent by text or email",
      "Natural-sounding voice",
    ],
    tags: ["24/7 Availability", "Lead Capture", "Virtual Receptionist"],
    bundledIn: ["accelerate"],
  },
  {
    slug: "ai-automations",
    name: "AI Automations",
    category: "automation",
    shortDesc: "Automatic lead follow-up, review requests, and CRM updates.",
    features: [
      "A free consultation to find what to automate",
      "Instant replies to new leads",
      "Automatic review requests and CRM updates",
      "Built on Make and n8n",
    ],
    tags: ["Workflow Automation", "Make / n8n", "Free Consultation"],
    bundledIn: ["accelerate"],
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    category: "growth",
    shortDesc: "Ongoing social media posting and management, matched to the rest of your brand.",
    features: [],
    tags: ["Social Media"],
    bundledIn: [],
    isAddOn: true,
    addOnPricing: "$59.99/mo base + $20 per additional account managed",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const coreServices = services.filter((service) => !service.isAddOn);
