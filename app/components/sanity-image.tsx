"use client";

import Image from "next/image";
import { focalPoint, imageSize, imageUrl } from "@/sanity/lib/image";
import type { SanityImage } from "@/sanity/lib/types";

type Props = {
  image: SanityImage;
  alt: string;
  sizes: string;
  /** Fill the parent box (which sets the size); the focal point she marked stays in view. */
  fill?: boolean;
  preload?: boolean;
  className?: string;
  /** With `fill`: show the whole image inside the box instead of cropping it (the course illustrations). */
  contain?: boolean;
};

/** Her photos straight from Sanity's image CDN, resized per screen. */
export function SanityImg({ image, alt, sizes, fill, preload, className, contain }: Props) {
  const { width, height } = imageSize(image);
  const loader = ({ width: w, quality }: { width: number; quality?: number }) =>
    imageUrl(image).width(w).quality(quality ?? 78).url();
  const common = { loader, src: imageUrl(image).url(), alt, sizes, preload, className };
  return fill ? (
    <Image
      {...common}
      fill
      style={contain ? { objectFit: "contain" } : { objectFit: "cover", objectPosition: focalPoint(image) }}
    />
  ) : (
    <Image {...common} width={width} height={height} />
  );
}
