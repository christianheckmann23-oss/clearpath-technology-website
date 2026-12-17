import { holidaySetupFee } from "@/lib/data/holiday";

/** Everything here is hidden once <html> has the `holiday-over` class. */

export function HolidayBanner() {
  return (
    <aside className="holiday-banner holiday-only" aria-label="Holiday special">
      <p>
        <strong>Holiday special: 50% off setup fees</strong> through December 31.{" "}
        <a href="/packages">See pricing</a>
      </p>
    </aside>
  );
}

export function HolidayLights() {
  return (
    <div className="holiday-lights holiday-only" aria-hidden="true">
      <span />
      <span />
    </div>
  );
}

export function HolidaySnow() {
  return (
    <div className="holiday-snow holiday-only" aria-hidden="true">
      <span />
    </div>
  );
}

/** The regular setup fee, crossed out beside the holiday price. */
export function SetupFee({ amount }: { amount: number }) {
  return (
    <>
      <span className="sr-only holiday-only">Regular price </span>
      <s className="holiday-was">${amount}</s>
      <span className="holiday-only">
        <span className="sr-only"> Holiday price</span>{" "}
        <span className="holiday-now">${holidaySetupFee(amount)}</span>
      </span>
    </>
  );
}
