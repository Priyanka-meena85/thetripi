"use client";

import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

export function TripsyAvatar({
  size = "md",
  animated = false,
  className,
}: {
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}) {
  const dims = size === "lg" ? "size-16" : size === "sm" ? "size-9" : "size-12";
  const iconDims = size === "lg" ? "size-7" : size === "sm" ? "size-4" : "size-5";
  const dotDims = size === "lg" ? "size-5" : "size-4";
  const prefersReducedMotion = useReducedMotion();
  const bob = animated && !prefersReducedMotion;

  return (
    <motion.div
      className={cn("relative shrink-0", dims, className)}
      animate={bob ? { y: [0, -5, 0] } : undefined}
      transition={bob ? { duration: 2.6, repeat: Infinity, ease: "easeInOut" } : undefined}
    >
      <div className="flex size-full items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-navy text-white shadow-lg ring-2 ring-white">
        <motion.div
          animate={bob ? { rotate: [0, -18, 14, -8, 0] } : undefined}
          transition={bob ? { duration: 3.4, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" } : undefined}
        >
          <Compass className={iconDims} />
        </motion.div>
      </div>
      <span
        className={cn(
          "absolute -right-0.5 -bottom-0.5 flex items-center justify-center rounded-full bg-[#25D366] ring-2 ring-white",
          dotDims
        )}
      >
        <span className="size-1.5 rounded-full bg-white" />
      </span>
    </motion.div>
  );
}
