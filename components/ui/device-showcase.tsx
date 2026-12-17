import Image from "next/image";
import { BrowserMockup } from "@/components/ui/browser-mockup";

interface DeviceShowcaseProps {
  desktopSrc: string;
  phoneSrc?: string;
  alt: string;
  url?: string;
  /** Set when the showcase renders above the fold so next/image preloads the desktop shot (LCP). */
  priority?: boolean;
}

/**
 * Desktop browser mockup with a phone frame overlapping the bottom-right
 * corner. Both frames show real screenshots. phoneSrc must be a mobile
 * screenshot (about 9:20, with space at the top for the notch).
 */
export function DeviceShowcase({ desktopSrc, phoneSrc, alt, url, priority }: DeviceShowcaseProps) {
  return (
    <div className="device-showcase">
      <BrowserMockup src={desktopSrc} alt={alt} url={url} width={1920} height={1200} priority={priority} />
      {phoneSrc && (
        <div className="phone-mockup" aria-hidden="true">
          <Image src={phoneSrc} alt="" fill sizes="200px" style={{ objectFit: "cover", objectPosition: "center top" }} />
        </div>
      )}
    </div>
  );
}
