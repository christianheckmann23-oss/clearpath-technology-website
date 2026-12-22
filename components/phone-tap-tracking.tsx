"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

/** Tells Google Analytics when any phone link on the site is tapped. The
    client portal counts "call_click" as phone taps, so keep that name. */
export function PhoneTapTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('a[href^="tel:"]')) {
        sendGAEvent("event", "call_click", {});
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
