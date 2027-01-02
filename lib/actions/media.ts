"use server";

import { requireStaff } from "@/lib/session";
import {
  ALLOWED_IMAGE_FORMATS,
  INCOMING_TRANSFORMATION,
  cloudinaryConfig,
  mediaFolder,
  signParams,
  type MediaKind,
} from "@/lib/cloudinary";

const KINDS: MediaKind[] = ["trip", "destination", "gallery", "blog"];

/**
 * A one-off signature that lets a logged-in staff member's browser upload one image straight
 * to Cloudinary, into our folder, in an allowed format, shrunk on arrival. Files never pass
 * through our server, so Vercel's request-size limits don't apply.
 */
export async function signImageUpload(kind: MediaKind, slug?: string) {
  await requireStaff();
  if (!KINDS.includes(kind)) throw new Error("Unknown upload type.");
  const cfg = cloudinaryConfig();
  if (!cfg) throw new Error("Image uploads aren't set up: CLOUDINARY_URL is missing.");
  const params = {
    allowed_formats: ALLOWED_IMAGE_FORMATS,
    folder: mediaFolder(kind, slug),
    timestamp: String(Math.floor(Date.now() / 1000)),
    transformation: INCOMING_TRANSFORMATION,
  };
  return { cloudName: cfg.cloud, apiKey: cfg.apiKey, params, signature: signParams(params, cfg.apiSecret) };
}
