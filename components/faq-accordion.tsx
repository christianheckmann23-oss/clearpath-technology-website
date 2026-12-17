import { FAQS } from "@/lib/data/faqs";

/** First column is the shorter one because its first answer starts open. */
const HALF = Math.floor(FAQS.length / 2);
const COLUMNS = [FAQS.slice(0, HALF), FAQS.slice(HALF)];

export function FaqAccordion() {
  return (
    <section className="faq-section">
      <div className="container faq-grid">
        {COLUMNS.map((column, c) => (
          <div key={column[0].q}>
            {column.map((item, i) => (
              <details className="faq-item" key={item.q} open={c === 0 && i === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
