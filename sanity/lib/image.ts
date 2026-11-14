import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "../env";
import type { SanityImage } from "./types";

const builder = createImageUrlBuilder({ projectId, dataset });

export function imageUrl(image: SanityImage) {
  return builder.image(image).auto("format").fit("max");
}

/** CSS object-position from the focal point she marked in the panel. */
export function focalPoint(image: SanityImage | null | undefined) {
  const h = image?.hotspot;
  return h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : "50% 30%";
}

/** Natural size from the asset id (image-<hash>-<w>x<h>-<ext>). */
export function imageSize(image: SanityImage | null | undefined) {
  const ref = image?.asset?._ref ?? "";
  const m = /-(\d+)x(\d+)-/.exec(ref);
  return m ? { width: Number(m[1]), height: Number(m[2]) } : { width: 1600, height: 1000 };
}
