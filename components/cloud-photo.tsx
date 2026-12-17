import Image from "next/image";

interface CloudPhotoProps {
  src: string;
  alt: string;
  /** Part of the photo to keep in view, as a CSS object-position value. */
  position?: string;
  priority?: boolean;
}

/** Photo cut along the edge of the logo's cloud, with a colored layer behind
    it. Bleeds off the right of its section, or the bottom on small screens. */
export function CloudPhoto({ src, alt, position = "50% 50%", priority }: CloudPhotoProps) {
  return (
    <div className="cloud-photo">
      <div className="cloud-photo-layer" aria-hidden="true" />
      <div className="cloud-photo-image">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 980px) 100vw, 50vw"
          style={{ objectPosition: position }}
        />
      </div>
    </div>
  );
}
