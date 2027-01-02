import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Card wrapper with a soft light sheen on hover. It used to tilt in 3D with framer-motion springs,
 * which stacked with the card's own lift and image zoom, did nothing on touch, and forced every card
 * to be client code. Now plain CSS: no JavaScript, and Tailwind only applies hover on devices that hover.
 */
export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("group/tilt relative", className)}>
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(260px_circle_at_30%_20%,rgba(255,255,255,0.22),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100 motion-reduce:hidden"
      />
    </div>
  );
}
