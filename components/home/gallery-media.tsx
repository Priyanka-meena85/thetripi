import { Camera } from "lucide-react";
import { SITE } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { GalleryGrid } from "@/components/home/gallery-grid";
import { getGalleryImages } from "@/lib/db/gallery";

const PRESS = ["Condé Nast Traveller", "Outlook Traveller", "YourStory", "Travel+Leisure"];

export async function GalleryMedia() {
  const images = await getGalleryImages();

  return (
    <section id="gallery" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Our Moments"
          title="Real Trips, Real Moments"
          description="Unfiltered snapshots from travellers out on the road with us."
          viewAllHref="/reviews"
          viewAllLabel="See more"
          className="mb-6"
        />
        <GalleryGrid images={images} />

        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Camera className="size-4" />
          Follow us on Instagram for more
        </a>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-border pt-8 sm:flex-row sm:justify-center">
          <span className="shrink-0 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            As featured in
          </span>
          <div className="group relative w-full max-w-xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]">
              {[...PRESS, ...PRESS].map((name, i) => (
                <span key={`${name}-${i}`} className="font-heading text-sm font-semibold whitespace-nowrap text-foreground/40">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
