export type Industry = "home-services" | "healthcare-wellness" | "general-business";

export interface IndustryInfo {
  slug: Industry;
  label: string;
  description: string;
}

export const industries: IndustryInfo[] = [
  {
    slug: "home-services",
    label: "Home Services",
    description: "Window, roofing, HVAC, and other contractor businesses that live or die on lead response time.",
  },
  {
    slug: "healthcare-wellness",
    label: "Healthcare & Wellness",
    description: "Small healthcare and wellness businesses.",
  },
  {
    slug: "general-business",
    label: "General Small Business",
    description: "Any small business that needs to look credible online and stop losing leads to slow follow-up.",
  },
];

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  industry: Industry;
  clientName: string;
  clientLocation?: string;
  clientUrl?: string;
  status: "published" | "coming-soon";
  headline: string;
  /** Two plain sentences for the homepage card */
  summary: string;
  /** Rendered directly after the linked client name — start mid-sentence ("had a...", "is a..."). */
  challenge: string;
  solution: string;
  metrics: CaseStudyMetric[];
  /** What was built, for projects without measured results */
  deliverables?: string[];
  heroImage?: string;
  /** Optional card image for the industry tabs — a composite/device shot shown
      as-is instead of wrapping heroImage in a browser frame. */
  cardImage?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "just-windows-usa",
    industry: "home-services",
    clientName: "Just Windows USA",
    clientLocation: "Mentor, OH",
    clientUrl: "https://www.justwindowsusa.com",
    status: "published",
    summary:
      "Website rebuild that reduced 235 SEO issues to 3 in four days, with automatic replies to every quote request.",
    headline: "Website rebuild, SEO fixes, and automated lead replies",
    challenge:
      "had a WordPress site carrying 235 SEO issues: 7 pages with no main heading, 8 pages Google couldn't read, and a quote form with no automated follow-up.",
    solution:
      "CirroFlow rebuilt the site, used Semrush to fix SEO issues on every page, and set up an automation that confirms each quote request with the customer and alerts the owner.",
    metrics: [
      { value: "232", label: "SEO issues fixed in 4 days" },
      { value: "97%", label: "Semrush site health score after rebuild" },
      { value: "$20", label: "Monthly hosting, down from $75/mo" },
      { value: "0s", label: "Wait for a reply after a quote request" },
    ],
    heroImage: "/assets/case-jw-home.jpg",
  },
  {
    slug: "apex-strength-club",
    industry: "general-business",
    clientName: "Apex Strength Club",
    clientLocation: "Vermilion, OH",
    clientUrl: "https://apexstrengthclub.com",
    status: "published",
    summary:
      "New website for a family-owned gym, with memberships available online during construction.",
    headline: "Website and local SEO for a new gym",
    challenge:
      "is a family-owned 24/7 strength gym in Vermilion, Ohio. With opening day coming and construction still underway, it had no website and couldn't be found in search.",
    solution:
      "CirroFlow built a dark-and-gold site to match the gym floor, with memberships, amenities, and a build-progress page. Local search setup was done before opening day.",
    metrics: [],
    deliverables: [
      "Custom website design",
      "Membership and amenities pages",
      "Build-progress page",
      "Local search setup",
    ],
    heroImage: "/assets/case-apex-home.jpg",
    cardImage: "/assets/case-apex-devices.jpg",
  },
];

export function getCaseStudiesByIndustry(industry: Industry): CaseStudy[] {
  return caseStudies.filter((cs) => cs.industry === industry && cs.status === "published");
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export const publishedCaseStudies = caseStudies.filter((cs) => cs.status === "published");
