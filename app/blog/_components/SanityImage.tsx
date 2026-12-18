import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/sanity/lib/image";

export interface SanityImageValue {
  asset?: {
    _id?: string;
    url?: string | null;
    metadata?: {
      lqip?: string | null;
      dimensions?: {
        width?: number | null;
        height?: number | null;
      } | null;
    } | null;
  } | null;
  alt?: string | null;
  caption?: string | null;
  hotspot?: unknown;
  crop?: unknown;
}

interface SanityImageProps {
  value: SanityImageValue | null | undefined;
  alt?: string;
  width?: number;
  height?: number;
  fit?: "crop" | "clip" | "max";
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function SanityImage({
  value,
  alt,
  width = 1200,
  height,
  fit,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1080px",
}: SanityImageProps) {
  if (!value?.asset) return null;

  const dims = value.asset.metadata?.dimensions;
  const computedHeight =
    height ||
    (dims?.width && dims?.height
      ? Math.round((width * dims.height) / dims.width)
      : Math.round(width / 2));

  const fitMode = fit ?? (height ? "crop" : "max");

  const src = urlFor(value as SanityImageSource)
    .width(width)
    .height(computedHeight)
    .fit(fitMode)
    .auto("format")
    .url();

  const lqip = value.asset.metadata?.lqip ?? undefined;

  return (
    <Image
      src={src}
      alt={alt || value.alt || ""}
      width={width}
      height={computedHeight}
      className={className}
      priority={priority}
      sizes={sizes}
      placeholder={lqip ? "blur" : "empty"}
      blurDataURL={lqip}
    />
  );
}
