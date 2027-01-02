"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 2000;

/**
 * Stacked photos that crossfade every 2 seconds. Stops while off screen and for
 * people who ask for reduced motion (they see the first photo only).
 */
export function PhotoCrossfade({
  photos,
  alt,
  className,
  sizes,
  priority,
}: {
  photos: { src: string; place: string }[];
  alt: string;
  className?: string;
  sizes?: ImageProps["sizes"];
  priority?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || reduced || photos.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [visible, reduced, photos.length]);

  return (
    <div ref={ref} className="absolute inset-0">
      {photos.map((photo, i) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={i === index ? `${alt}: ${photo.place}` : ""}
          aria-hidden={i === index ? undefined : true}
          fill
          sizes={sizes}
          priority={priority && i === 0}
          className={cn(
            className,
            "transition-opacity duration-700 ease-in-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
    </div>
  );
}
