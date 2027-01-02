import { Camera } from "lucide-react";
import { SITE } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { GalleryGrid } from "@/components/home/gallery-grid";
import { getGalleryImages } from "@/lib/db/gallery";
import { ComingSoon } from "@/components/shared/coming-soon";

export async function GalleryMedia() {
  const images = await getGalleryImages();

  return (
    <section id="gallery" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Our Moments"
          title="Real Trips, Real Moments"
          description="Snapshots from our trips."
          className="mb-6"
        />
        {images.length > 0 ? (
          <GalleryGrid images={images} />
        ) : (
          <ComingSoon title="Trip photos coming soon" icon={Camera} />
        )}

        {SITE.instagram && (
        <a
          href={SITE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Camera className="size-4" />
          Follow us on Instagram for more
        </a>
        )}

      </ScrollReveal>
    </section>
  );
}
