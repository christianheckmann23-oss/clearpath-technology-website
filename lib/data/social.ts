import type { Metadata } from "next";
import { site } from "@/lib/data/site";

const image = `${site.url}/assets/cirroflow-og.png`;

// "./" resolves to the path of whichever page is being rendered. A fixed URL
// here would be inherited by every page and mark them all as copies of it.
export const ownUrl = "./";

// No title or description on purpose: Next.js fills them from each page's own.
export const baseOpenGraph = {
  type: "website",
  siteName: site.name,
  url: ownUrl,
  images: [{ url: image, width: 1200, height: 630 }],
} satisfies Metadata["openGraph"];

export const baseTwitter = {
  card: "summary_large_image",
  images: [image],
} satisfies Metadata["twitter"];
