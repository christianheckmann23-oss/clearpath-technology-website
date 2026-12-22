"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { track } from "@vercel/analytics";
import { gaEventName, type AnalyticsEventName } from "@/lib/analytics";

export type EventProperties = Record<string, string | number | boolean | null>;

/** Sends one event to both Vercel Analytics and Google Analytics 4. */
export function trackEvent(event: AnalyticsEventName, properties: EventProperties = {}) {
  track(event, properties);
  // The GA tag is only rendered in production (see app/layout.tsx).
  if (process.env.NODE_ENV === "production") {
    sendGAEvent("event", gaEventName[event], properties);
  }
}
