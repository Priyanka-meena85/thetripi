"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { RevealText } from "@/components/motion/reveal-text";
import { EASE_OUT_SOFT } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

export type TripPreview = {
  slug: string;
  title: string;
  place: string;
  image: string;
  /** Optional short muted clip (mp4/webm). Without one, the card shows the photo. */
  video?: string;
};

const ADVANCE_MS = 6000;

/**
 * "See what the trip actually feels like": a coverflow of trip previews. The centre card is live;
 * its neighbours fan out in 3D. Auto-advances only while on screen and not hovered or focused.
 */
export function TripPreviews({ items }: { items: TripPreview[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const n = items.length;

  const go = useCallback(
    (dir: number) => setActive((a) => (a + dir + n) % n),
    [n],
  );

  useEffect(() => {
    if (reduced || paused || !inView || n < 2) return;
    const t = setTimeout(() => go(1), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [active, paused, inView, reduced, n, go]);

  if (n === 0) return null;
  const current = items[active]!;

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <section
      ref={ref}
      aria-roledescription="carousel"
      aria-label="Trip previews"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#1c3f6e_0%,#10294a_45%,#0a1a30_100%)] py-16 text-white sm:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-blue uppercase">
          From the road
        </p>
        <h2 className="max-w-3xl font-heading text-[1.75rem] leading-tight font-bold tracking-tight text-balance sm:text-5xl">
          <RevealText text="See what the trip" />{" "}
          <RevealText
            text="actually feels like."
            className="text-brand-orange"
          />
        </h2>
      </div>

      {/* Stage */}
      <motion.div
        className="relative mx-auto mt-10 h-[440px] max-w-6xl touch-pan-y [perspective:1400px] sm:mt-14 sm:h-[520px]"
        drag={reduced ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={onDragEnd}
      >
        {items.map((item, i) => {
          let d = i - active;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const abs = Math.abs(d);
          const visible = abs <= 3;
          return (
            <motion.button
              key={item.slug + i}
              type="button"
              tabIndex={d === 0 ? -1 : 0}
              aria-label={d === 0 ? undefined : `Show ${item.title}`}
              aria-hidden={!visible}
              onClick={() => d !== 0 && setActive(i)}
              className="absolute top-0 left-1/2 h-full w-[250px] cursor-pointer overflow-hidden rounded-3xl bg-navy text-left shadow-2xl shadow-black/40 sm:w-[300px]"
              initial={false}
              animate={{
                x: `calc(-50% + ${d * (reduced ? 240 : 170)}px)`,
                rotateY: reduced ? 0 : d * -32,
                scale: 1 - Math.min(abs, 3) * 0.1,
                opacity: visible ? 1 - abs * 0.22 : 0,
                filter: d === 0 ? "brightness(1)" : "brightness(0.55)",
              }}
              style={{
                zIndex: 10 - abs,
                pointerEvents: visible ? "auto" : "none",
              }}
              transition={{ duration: reduced ? 0 : 0.75, ease: EASE_OUT_SOFT }}
            >
              {item.video && d === 0 ? (
                <video
                  key={item.video}
                  src={item.video}
                  poster={item.image}
                  autoPlay={!reduced}
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 size-full object-cover"
                />
              ) : (
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              )}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_45%,rgb(10_26_48/0.9)_100%)]" />
              <div className="absolute top-3 left-3 flex gap-1.5 text-xs font-semibold">
                <span className="rounded-full bg-brand-orange-ink px-2.5 py-1 text-white">
                  Preview
                </span>
                {item.video && (
                  <span className="rounded-full bg-black/45 px-2.5 py-1 text-white">
                    Video
                  </span>
                )}
              </div>
              {d === 0 && !item.video && (
                <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40 backdrop-blur-md">
                  <Play className="size-6 fill-white text-white" />
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-brand-orange uppercase">
                  {item.place}
                </p>
                <p className="font-heading text-lg font-semibold text-white">
                  {item.title}
                </p>
              </div>
              {d === 0 && !reduced && (
                <motion.span
                  key={`bar-${active}-${paused}-${inView}`}
                  className="absolute bottom-0 left-0 h-1 bg-brand-orange"
                  initial={{ width: "0%" }}
                  animate={{ width: paused || !inView ? "0%" : "100%" }}
                  transition={{
                    duration: paused || !inView ? 0 : ADVANCE_MS / 1000,
                    ease: "linear",
                  }}
                />
              )}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Controls */}
      <div className="mt-8 flex flex-col items-center gap-4">
        <div className="flex items-center gap-5">
          <button
            type="button"
            aria-label="Previous preview"
            onClick={() => go(-1)}
            className="flex size-12 items-center justify-center rounded-full ring-1 ring-white/30 transition-colors hover:bg-white hover:text-navy focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:outline-none"
          >
            <ChevronLeft className="size-5" />
          </button>
          <span
            className="min-w-12 text-center text-sm tabular-nums text-white/80"
            aria-live="polite"
          >
            {active + 1} / {n}
          </span>
          <button
            type="button"
            aria-label="Next preview"
            onClick={() => go(1)}
            className="flex size-12 items-center justify-center rounded-full ring-1 ring-white/30 transition-colors hover:bg-white hover:text-navy focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:outline-none"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
        <Link
          href={`/packages/${current.slug}`}
          className="inline-flex min-h-11 items-center gap-2 font-heading text-lg font-semibold text-white hover:text-brand-orange"
        >
          {current.title} <ChevronRight className="size-4" />
        </Link>
        <div className="flex gap-1.5" aria-hidden>
          {items.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-brand-orange" : "w-1.5 bg-white/35"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
