"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { Camera } from "lucide-react";
import { SITE } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const MOMENTS = [
  { key: "rishikesh-rafting", url: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Rafting_in_rishikesh.jpg" },
  { key: "backpackers", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Lassen_backpackers.jpg/1920px-Lassen_backpackers.jpg" },
  { key: "gulmarg-tourists", url: "https://upload.wikimedia.org/wikipedia/commons/8/82/Tourists_at_the_Gulmarg_Gondola_station_in_2013.jpg" },
  { key: "everest-trekkers", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Everest_Base_Camp_Trek_Nepal.jpg/1920px-Everest_Base_Camp_Trek_Nepal.jpg" },
  { key: "ganga-aarti", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/GANGA_AARTI_FF.jpg/1920px-GANGA_AARTI_FF.jpg" },
  { key: "ubud-dance", url: "https://upload.wikimedia.org/wikipedia/commons/8/86/Legong_Dance%2C_Ubud%2C_Bali_02.JPG" },
  { key: "cappadocia-balloon", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Cappadocia_Balloon_Inflating_Wikimedia_Commons.JPG/1920px-Cappadocia_Balloon_Inflating_Wikimedia_Commons.JPG" },
  { key: "hanoi-street", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Old_Quarter_street_scene%2C_Hanoi_%281%29_%2838464672752%29.jpg/1920px-Old_Quarter_street_scene%2C_Hanoi_%281%29_%2838464672752%29.jpg" },
  { key: "iceland-hike", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Hiking_trail_at_N%C3%A1mafjall_Mountain%2C_Iceland%2C_20240716_1140_1373.jpg/1920px-Hiking_trail_at_N%C3%A1mafjall_Mountain%2C_Iceland%2C_20240716_1140_1373.jpg" },
  { key: "bangkok-temple", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Wat_Phra_Kaew_by_Ninara_TSP_edit_crop.jpg/1920px-Wat_Phra_Kaew_by_Ninara_TSP_edit_crop.jpg" },
  { key: "meghalaya-bridge", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Living_root_bridge%2C_Maghalaya%2C_India1.jpg/1920px-Living_root_bridge%2C_Maghalaya%2C_India1.jpg" },
  { key: "ladakh-trek-camp", url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/India_-_Ladakh_-_Trekking_-_041_-_Camp_Day_2_at_Nuruchan_Campsite_%283905765143%29.jpg/1920px-India_-_Ladakh_-_Trekking_-_041_-_Camp_Day_2_at_Nuruchan_Campsite_%283905765143%29.jpg" },
];

const PRESS = ["Condé Nast Traveller", "Outlook Traveller", "YourStory", "Travel+Leisure"];

export function GalleryMedia() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="gallery" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Our Moments"
          title="Real Trips, Real Moments"
          description="Unfiltered snapshots from travellers out on the road with us."
          viewAllHref="/reviews"
          viewAllLabel="See more"
          className="mb-6"
        />
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-6">
          {MOMENTS.map(({ key, url }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.45, delay: (i % 6) * 0.06, ease: "easeOut" }
              }
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <Image
                src={url}
                alt="Traveller moment"
                fill
                sizes="(min-width: 768px) 16vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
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
