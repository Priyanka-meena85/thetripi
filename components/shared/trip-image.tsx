import Image, { type ImageProps } from "next/image";
import { Mountain } from "lucide-react";
import { cn } from "@/lib/utils";

/** A trip photo, or a plain "photos coming soon" panel until the client sends real ones. */
export function TripImage({ src, alt, className, ...rest }: Omit<ImageProps, "src"> & { src?: string | null }) {
  if (src) return <Image src={src} alt={alt} className={className} {...rest} />;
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
