"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import type { GalleryImage } from "@prisma/client";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-6">
      {images.map((image, i) => (
        <motion.div
          key={image.id}
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: (i % 6) * 0.06, ease: "easeOut" }
          }
          className="group relative aspect-square overflow-hidden rounded-xl"
        >
          <Image
            src={image.imageUrl}
            alt={image.caption ?? "Traveller moment"}
            fill
            sizes="(min-width: 768px) 16vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </motion.div>
      ))}
    </div>
  );
}
