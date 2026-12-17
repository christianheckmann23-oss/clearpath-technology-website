import Image from "next/image";
import { publishedCaseStudies } from "@/lib/data/case-studies";

/** Real client projects. Sits where most agencies put reviews; once there
    are Google reviews to show, they belong directly above this. */
export function RecentWork({ overlap = false }: { overlap?: boolean }) {
  return (
    <section className={overlap ? "work-section" : "section work-index"} id="work">
      <div className="container">
        <div className={overlap ? "work-panel" : undefined}>
          {overlap && (
            <div className="work-head">
              <h2>Recent work</h2>
            </div>
          )}
          <div className="work-grid">
            {publishedCaseStudies.map((study) => (
              <a href={`/case-studies/${study.slug}`} className="work-item" key={study.slug}>
                {study.heroImage && (
                  <span className="work-shot">
                    <Image
                      src={study.heroImage}
                      alt={`${study.clientName} website homepage`}
                      fill
                      sizes="(max-width: 760px) 100vw, 560px"
                    />
                  </span>
                )}
                {overlap ? <h3>{study.clientName}</h3> : <h2>{study.clientName}</h2>}
                <span className="work-place">{study.clientLocation}</span>
                <p>{study.summary}</p>
                <span className="text-link">View project</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
