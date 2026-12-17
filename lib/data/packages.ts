export type PackageTierSlug = "foundation" | "growth" | "accelerate";
export type AnalyticsLevel = "none" | "pixel-only" | "full-ga4";

export interface PackageTier {
  slug: PackageTierSlug;
  name: string;
  setupFee: number;
  monthly: number;
  tagline: string;
  included: string[];
  analytics: AnalyticsLevel;
  highlight?: boolean;
}

export interface AddOn {
  slug: string;
  name: string;
  pricing: string;
  description: string;
}

export const scalesNote =
  "Larger projects are quoted individually.";

export const packages: PackageTier[] = [
  {
    slug: "foundation",
    name: "Foundation",
    setupFee: 199,
    monthly: 20,
    tagline: "A website with hosting and basic SEO.",
    included: [
      "Templated 3-5 page website build",
      "Website hosting",
      "Basic on-page SEO (meta tags, structure, local schema)",
    ],
    analytics: "none",
  },
  {
    slug: "growth",
    name: "Growth",
    setupFee: 399,
    monthly: 35,
    tagline: "Custom design with ongoing SEO.",
    included: [
      "Everything in Foundation",
      "Custom website design (not templated)",
      "Full on-page + technical SEO",
      "AI Search Optimization (ChatGPT, Google AI, Perplexity)",
      "Vercel Analytics (pixel-only visitor tracking)",
    ],
    analytics: "pixel-only",
    highlight: true,
  },
  {
    slug: "accelerate",
    name: "Accelerate",
    setupFee: 899,
    monthly: 49,
    tagline: "Everything in Growth, plus call answering and automation.",
    included: [
      "Everything in Growth",
      "AI Call Agent / virtual receptionist (monthly cost varies with usage)",
      "AI Automations, scoped to your business",
      "Monthly email newsletter",
      "Full GA4 + conversion tracking dashboard",
    ],
    analytics: "full-ga4",
  },
];

export const addOns: AddOn[] = [
  {
    slug: "social-media-management",
    name: "Social Media Management",
    pricing: "$59.99/mo base + $20 per additional account managed",
    description:
      "Posting and account management, for Accelerate clients.",
  },
  {
    slug: "advertising",
    name: "Advertising / Ads Management",
    pricing: "Custom, per campaign",
    description:
      "Paid campaign management on Google and Meta. Ad spend is always billed directly to your own ad accounts, separate from the management fee.",
  },
  {
    slug: "gbp-workspace-setup",
    name: "Google Business Profile + Workspace Setup",
    pricing: "$10/mo",
    description:
      "Google Business Profile and Gmail/Workspace setup and ongoing management, available as an add-on for any package tier.",
  },
  {
    slug: "email-newsletter",
    name: "Email Newsletter",
    pricing: "$5/mo",
    description:
      "A monthly email newsletter. Already included in Accelerate.",
  },
  {
    slug: "blog-content",
    name: "Blog Content",
    pricing: "$5 per post",
    description:
      "Blog posts written for your website, available with any plan.",
  },
  {
    slug: "ai-automations-custom",
    name: "AI Automations (Custom / Advanced)",
    pricing: "Custom, after a free consultation",
    description:
      "For automation beyond what Accelerate includes.",
  },
];
