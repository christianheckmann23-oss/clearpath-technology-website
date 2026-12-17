import { coreServices } from "./services";

export interface NavLink {
  label: string;
  href: string;
}

export const serviceNav: NavLink[] = coreServices.map((service) => ({
  label: service.name,
  href: `/services/${service.slug}`,
}));

export const primaryNav: NavLink[] = [
  { label: "Our Work", href: "/case-studies" },
  { label: "Pricing", href: "/packages" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];
