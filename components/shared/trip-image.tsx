import Image, { type ImageProps } from "next/image";
import { Mountain } from "lucide-react";
import { cn } from "@/lib/utils";
import { placeholderPhotos } from "@/lib/placeholder-photos";
import { PhotoCrossfade } from "@/components/shared/photo-crossfade";

/**
 * A trip or destination photo. Without one, it falls back to the temporary placeholder
 * photos for `fallbackSlug` (see lib/placeholder-photos.ts): a 2-second crossfade with
 * `slideshow`, otherwise the first photo. With no placeholder either, a plain
 * "photos coming soon" panel.
 */
export function TripImage({
  src,
  alt,
  className,
  fallbackSlug,
  slideshow = false,
  ...rest
}: Omit<ImageProps, "src"> & { src?: string | null; fallbackSlug?: string; slideshow?: boolean }) {
  if (src) return <Image src={src} alt={alt} className={className} {...rest} />;

  const photos = placeholderPhotos(fallbackSlug);
  if (photos.length > 0 && rest.fill) {
    if (slideshow && photos.length > 1) {
      return (
        <PhotoCrossfade photos={photos} alt={alt} className={className} sizes={rest.sizes} priority={rest.priority} />
      );
    }
    return <Image src={photos[0].src} alt={`${alt}: ${photos[0].place}`} className={className} {...rest} />;
  }

  return (
    <div
      role="img"
      aria-label={`${alt}: photos coming soon`}
      className={cn(
        "flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy to-brand-blue-dark text-white/80",
        rest.fill ? "absolute inset-0" : "h-full w-full",
      )}
    >
      <Mountain className="size-8" aria-hidden />
      <span className="text-xs font-semibold tracking-wider uppercase">Photos coming soon</span>
    </div>
  );
}
