import Image from "next/image";
import { PlayCircle, Camera } from "lucide-react";
import { SITE } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const GALLERY_SEEDS = [
  { seed: "gallery-1", isVideo: false },
  { seed: "gallery-2", isVideo: true },
  { seed: "gallery-3", isVideo: false },
  { seed: "gallery-4", isVideo: false },
  { seed: "gallery-5", isVideo: true },
  { seed: "gallery-6", isVideo: false },
];

const PRESS = ["Condé Nast Traveller", "Outlook Traveller", "YourStory", "Travel+Leisure"];

export function GalleryMedia() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <ScrollReveal>
        <SectionHeading eyebrow="From our travellers" title="Photo Gallery" viewAllHref="/reviews" viewAllLabel="See more" className="mb-6" />
        <div className="grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-6">
          {GALLERY_SEEDS.map(({ seed, isVideo }, i) => (
            <div
              key={seed}
              className={`relative aspect-square overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2 aspect-auto" : ""}`}
            >
              <Image
                src={`https://picsum.photos/seed/${seed}/600/600`}
                alt="Traveller photo"
                fill
                sizes="(min-width: 768px) 16vw, 33vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              {isVideo && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <PlayCircle className="size-8 text-white drop-shadow sm:size-10" />
                </div>
              )}
            </div>
          ))}
        </div>

        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Camera className="size-4" />
          Follow us on Instagram for more
        </a>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 border-t border-border pt-8">
          <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            As featured in
          </span>
          {PRESS.map((name) => (
            <span key={name} className="font-heading text-sm font-semibold text-foreground/40">
              {name}
            </span>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
