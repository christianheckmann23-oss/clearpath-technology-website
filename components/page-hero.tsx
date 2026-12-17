import type { ComponentProps, ReactNode } from "react";
import { CloudPhoto } from "@/components/cloud-photo";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  /** Device mockup or similar, shown beside the text */
  visual?: ReactNode;
  /** Full-bleed photo, shown beside the text */
  photo?: ComponentProps<typeof CloudPhoto>;
  children?: ReactNode;
}

/** Opening band for inner pages. */
export function PageHero({ eyebrow, title, lede, visual, photo, children }: PageHeroProps) {
  const variant = visual ? " page-hero-split" : photo ? " has-cloud-photo" : "";
  return (
    <section className={`page-hero${variant}`}>
      <div className="container page-hero-inner">
        <div className="page-hero-text">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1>{title}</h1>
          {lede && <p>{lede}</p>}
          {children}
        </div>
        {visual && <div>{visual}</div>}
      </div>
      {photo && <CloudPhoto {...photo} priority />}
    </section>
  );
}
