/** Holiday special. After `endsAt`, the script in app/layout.tsx adds
    `holiday-over` to <html> and the CSS puts the site back to normal. */
export const holiday = {
  /** Midnight Eastern at the end of December 31, 2026. */
  endsAt: "2027-01-01T05:00:00Z",
  setupDiscount: 0.5,
};

export const holidayScript = `if(Date.now()>=${Date.parse(holiday.endsAt)})document.documentElement.classList.add("holiday-over")`;

/** Rounded down to whole dollars. */
export function holidaySetupFee(setupFee: number) {
  return Math.floor(setupFee * (1 - holiday.setupDiscount));
}
