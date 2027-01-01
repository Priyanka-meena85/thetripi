"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { RailButton } from "@/components/shared/rail-button";
import { InstagramIcon } from "@/components/shared/social-icons";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import type { Reel } from "@/lib/data/reels";

/** A row of 9:16 reels. Each clip plays muted only while it is on screen; one tap unmutes it. */
export function ReelsRow({ reels }: { reels: Reel[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // Mouse users can't scroll a row sideways with a wheel, so give them buttons.
  const scrollBy = (dir: 1 | -1) =>
    rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: reduced ? "auto" : "smooth" });

  return (
    <>
      <div
        ref={rail}
        className="flex snap-x snap-mandatory scroll-pl-[max(1rem,calc((100%_-_80rem)/2_+_2rem))] gap-4 overflow-x-auto pr-4 pb-4 pl-[max(1rem,calc((100%_-_80rem)/2_+_2rem))] [scrollbar-width:none] sm:gap-5 lg:mx-auto lg:max-w-[calc(80rem_-_4rem)] lg:scroll-pl-0 lg:px-0 lg:[width:calc(100%_-_4rem)]"
      >
        {reels.map((reel) => (
          <ReelCard key={reel.id} reel={reel} />
        ))}
      </div>
      <div className="mx-auto mt-3 flex max-w-7xl justify-end gap-2 px-4 sm:px-6 lg:px-8">
        <RailButton label="Previous reels" onClick={() => scrollBy(-1)}>
          <ChevronLeft className="size-5" />
        </RailButton>
        <RailButton label="Next reels" onClick={() => scrollBy(1)}>
          <ChevronRight className="size-5" />
        </RailButton>
      </div>
    </>
  );
}

function ReelCard({ reel }: { reel: Reel }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = video.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <figure className="group relative aspect-[9/16] w-[62vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-3xl bg-navy sm:w-[260px] lg:w-[calc((100%_-_3.75rem)/4)] xl:w-[calc((100%_-_5rem)/5)]">
      {reel.video ? (
        <video
          ref={video}
          src={reel.video}
          poster={reel.poster}
          muted={muted}
          loop
          playsInline
          preload="none"
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <Image
          src={reel.poster}
          alt={reel.caption}
          fill
          sizes="(min-width: 640px) 260px, 62vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_60%,rgb(10_26_48/0.85)_100%)]" />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <span className="text-sm leading-snug font-medium text-white">
          {reel.caption}
        </span>
        <span className="flex shrink-0 gap-2">
          {reel.video && (
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute reel" : "Mute reel"}
              className="flex size-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
            >
              {muted ? (
                <VolumeX className="size-4" />
              ) : (
                <Volume2 className="size-4" />
              )}
            </button>
          )}
          <a
            href={reel.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open on Instagram: ${reel.caption}`}
            className="flex size-10 items-center justify-center rounded-full bg-white text-navy focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:outline-none"
          >
            <InstagramIcon className="size-4" />
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
