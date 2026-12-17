/** Tools the call answering and automation services actually connect to. */
const TOOLS = [
  "Gmail", "Outlook", "Google Calendar", "Google Sheets", "Google Business Profile", "QuickBooks",
  "Stripe", "Jobber", "Housecall Pro", "HubSpot", "Slack", "Twilio",
];

export function WorksWith() {
  return (
    <section className="works-with">
      <div className="container">
        <h2>Works with what you already use</h2>
        <ul>
          {TOOLS.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
