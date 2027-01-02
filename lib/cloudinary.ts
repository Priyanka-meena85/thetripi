import { createHash } from "node:crypto";
import { CLOUDINARY_CLOUD } from "./media";

/**
 * Server-side Cloudinary helpers. CLOUDINARY_URL (cloudinary://key:secret@cloud) never leaves
 * the server; the browser only ever gets one-off upload signatures from lib/actions/media.ts.
 */
export function cloudinaryConfig() {
  const raw = process.env.CLOUDINARY_URL;
  if (!raw) return null;
  const u = new URL(raw);
  return { cloud: u.hostname, apiKey: decodeURIComponent(u.username), apiSecret: decodeURIComponent(u.password) };
}

/** Cloudinary's signature: sorted `key=value` pairs joined by `&`, plus the secret, SHA-1. */
export function signParams(params: Record<string, string>, apiSecret: string) {
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(toSign + apiSecret).digest("hex");
}

/** Where each kind of upload goes in the media library. */
export type MediaKind = "trip" | "destination" | "gallery" | "blog";

export function mediaFolder(kind: MediaKind, slug?: string) {
  const safe = slug && /^[a-z0-9-]{1,80}$/.test(slug) ? slug : "unsorted";
  switch (kind) {
    case "trip":
      return `thetripi/trips/${safe}`;
    case "destination":
      return `thetripi/destinations/${safe}`;
    case "gallery":
      return "thetripi/gallery";
    case "blog":
      return "thetripi/blog";
  }
}

/**
 * Applied by Cloudinary as the file arrives: nothing bigger than 2400px is stored, at high
 * quality. Delivery then resizes per screen, so full-size originals never reach a visitor.
 */
export const INCOMING_TRANSFORMATION = "c_limit,w_2400,h_2400,q_auto:good";
export const ALLOWED_IMAGE_FORMATS = "jpg,jpeg,png,webp,avif,heic,heif";

const OUR_UPLOADS = new RegExp(`^https://res\\.cloudinary\\.com/${CLOUDINARY_CLOUD}/image/upload/(?:v\\d+/)?(thetripi/[A-Za-z0-9/_-]+)\\.[a-z0-9]+$`);

/** The public id of an image we uploaded, or null for any other URL. */
export function ourPublicId(url: string) {
  return url.match(OUR_UPLOADS)?.[1] ?? null;
}

export function isOurImageUrl(url: string) {
  return ourPublicId(url) !== null;
}

/**
 * An image reference the site may store and render: one of our Cloudinary uploads or a
 * file shipped in /public (a single leading slash, so "//evil.example" doesn't count).
 */
export function isAllowedImageRef(url: string) {
  return isOurImageUrl(url) || /^\/(?!\/)[\w./-]+$/.test(url);
}

/** Remove an uploaded image (and its CDN copies). Best effort: a failure is logged, not thrown. */
export async function destroyImage(url: string) {
  const cfg = cloudinaryConfig();
  const publicId = ourPublicId(url);
  if (!cfg || !publicId) return;
  const params = { invalidate: "true", public_id: publicId, timestamp: String(Math.floor(Date.now() / 1000)) };
  const body = new FormData();
  for (const [k, v] of Object.entries(params)) body.append(k, v);
  body.append("api_key", cfg.apiKey);
  body.append("signature", signParams(params, cfg.apiSecret));
  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cfg.cloud}/image/destroy`, { method: "POST", body });
    if (!res.ok) console.warn(`[cloudinary] destroy ${publicId}: HTTP ${res.status}`);
  } catch (err) {
    console.warn(`[cloudinary] destroy ${publicId}:`, err);
  }
}
