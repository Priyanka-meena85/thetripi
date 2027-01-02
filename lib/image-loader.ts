import type { ImageLoaderProps } from "next/image";

const CLOUDINARY_UPLOAD = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/(?:image|video)\/upload\/)(.+)$/;
// One path segment of Cloudinary transformations, e.g. "so_8" or "c_crop,g_south_west,w_0.78".
const TRANSFORM_SEGMENT = /^[a-z]{1,3}_[^/,]+(,[a-z]{1,3}_[^/,]+)*$/;

/**
 * Site-wide next/image loader (next.config.ts → images.loaderFile).
 *
 * Cloudinary URLs are resized by Cloudinary (right width, WebP/AVIF, auto quality), so our
 * photos never touch Vercel's image-optimisation quota. Any transformations already in the
 * URL (a crop, a video still) run first, then this resize.
 *
 * A custom loader switches Next's own optimiser off, so anything else is served as-is; the only
 * such images left are the 14 KB logo and local icons. Put photos on Cloudinary.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  const m = src.match(CLOUDINARY_UPLOAD);
  if (!m) return src;
  const parts = m[2].split("/");
  let i = 0;
  while (i < parts.length - 1 && TRANSFORM_SEGMENT.test(parts[i])) i++;
  const step = `f_auto,${quality ? `q_${quality}` : "q_auto"},c_limit,w_${width}`;
  return m[1] + [...parts.slice(0, i), step, ...parts.slice(i)].join("/");
}
