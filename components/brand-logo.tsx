import Image from "next/image";

/* Official CirroFlow horizontal logo. One-color versions of the source file
   cirroflow-logo.png: brand blue by default, white with `onDark`. .nav-logo img sets the height. */
export function BrandLogo({ priority = false, onDark = false }: { priority?: boolean; onDark?: boolean }) {
  return (
    <Image
      src={onDark ? "/assets/cirroflow-logo-white.png" : "/assets/cirroflow-logo-blue.png"}
      alt="CirroFlow Technologies"
      width={234}
      height={56}
      priority={priority}
    />
  );
}
