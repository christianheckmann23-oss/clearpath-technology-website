"use client";

import type { AnchorHTMLAttributes } from "react";
import type { AnalyticsEventName } from "@/lib/analytics";
import { trackEvent, type EventProperties } from "@/lib/track-event";

interface TrackedLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  event: AnalyticsEventName;
  properties?: EventProperties;
}

/** Plain `<a>` that fires an analytics event on click — lets a
    Server Component page track a link click without itself becoming a
    Client Component. */
export function TrackedLink({ event, properties, onClick, ...anchorProps }: TrackedLinkProps) {
  return (
    <a
      {...anchorProps}
      onClick={(e) => {
        trackEvent(event, properties);
        onClick?.(e);
      }}
    />
  );
}
