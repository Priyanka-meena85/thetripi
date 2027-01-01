import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export function TripsyAvatar({ size = "md", className }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const dims = size === "lg" ? "size-16" : size === "sm" ? "size-9" : "size-12";
  const iconDims = size === "lg" ? "size-7" : size === "sm" ? "size-4" : "size-5";
  const dotDims = size === "lg" ? "size-5" : "size-4";

  return (
    <div className={cn("relative shrink-0", dims, className)}>
      <div className="flex size-full items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-navy text-white shadow-lg ring-2 ring-white">
        <Compass className={iconDims} />
      </div>
      <span
        className={cn(
          "absolute -right-0.5 -bottom-0.5 flex items-center justify-center rounded-full bg-[#25D366] ring-2 ring-white",
          dotDims
        )}
      >
        <span className="size-1.5 rounded-full bg-white" />
      </span>
    </div>
  );
}
