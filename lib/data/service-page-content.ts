export interface ServicePageContent {
  title: string;
  description: string;
}

export const servicePageContent: Record<string, ServicePageContent> = {
  "web-design": {
    title: "Web design for small businesses",
    description: "Fast, mobile-friendly websites with quote forms and tap-to-call built in.",
  },
  "website-hosting": {
    title: "Managed website hosting",
    description: "Hosting, security, backups, and monitoring, included in every plan.",
  },
  "seo": {
    title: "Local SEO for Ohio businesses",
    description: "Technical fixes, page improvements, and local search work to raise your rankings on Google Search and Maps.",
  },
  "ai-search-optimization": {
    title: "AI search optimization",
    description: "Website and content updates that help ChatGPT, Google AI Overviews, and Perplexity find and cite your business.",
  },
  "ai-call-agents": {
    title: "AI call answering and receptionists",
    description: "A virtual receptionist answers calls around the clock, collects the details, and texts them to you. Monthly cost depends on call minutes.",
  },
  "ai-automations": {
    title: "Automation for small businesses",
    description: "Automatic lead follow-up, review requests, document handling, and CRM updates.",
  },
};
