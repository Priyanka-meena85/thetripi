"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";

/**
 * The footer's closing scene: a dusk sky, drifting clouds and four Himalayan ridges that rise at
 * different speeds as the footer scrolls in. Drawn in code, so it is sharp at every width and weighs nothing.
 */

const W = 1440;
const H = 320;

/**
 * Deterministic ridgeline by midpoint displacement: a few anchor peaks, then recursive roughness,
 * so it reads like a real range (dominant summits, rough shoulders) and is identical on every render.
 */
function ridgePoints(seed: number, base: number, amp: number, anchors: number[], roughness = 0.52): [number, number][] {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647 - 0.5;
  };
  // anchors: relative peak heights (0..1) spread evenly across the width
  let pts: [number, number][] = anchors.map((a, i) => [(i / (anchors.length - 1)) * W, base - a * amp]);
  let spread = amp * 0.55;
  for (let depth = 0; depth < 6; depth++) {
    const next: [number, number][] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i]!;
      const [x2, y2] = pts[i + 1]!;
      next.push([x1, y1], [(x1 + x2) / 2, (y1 + y2) / 2 + rand() * spread]);
    }
    next.push(pts[pts.length - 1]!);
    pts = next;
    spread *= roughness;
  }
  return pts.map(([x, y]) => [x, Math.min(y, H)]);
}

const toPath = (pts: [number, number][]) =>
  `M0 ${H} ` + pts.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join(" ") + ` L${W} ${H} Z`;

const FAR = toPath(ridgePoints(7, 230, 200, [0.35, 0.7, 0.45, 0.95, 0.55, 0.8, 0.4, 0.62, 0.3]));
/** Below this jagged line the far range is rock, above it snow. */
const FAR_ROCK = toPath(ridgePoints(13, 150, 40, [0.2, 0.5, 0.1, 0.6, 0.3, 0.45, 0.2, 0.5, 0.2], 0.7));
const MID = toPath(ridgePoints(23, 250, 120, [0.5, 0.3, 0.75, 0.4, 0.2, 0.65, 0.35, 0.55]));
const MID2 = toPath(ridgePoints(41, 280, 80, [0.3, 0.6, 0.25, 0.5, 0.7, 0.3, 0.45]));
const NEAR = toPath(ridgePoints(59, 305, 46, [0.4, 0.2, 0.55, 0.3, 0.45, 0.25, 0.5, 0.35]));

export function FooterMountains() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const still = reduced ? 0 : 1;
  const yFar = useTransform(scrollYProgress, [0, 1], [70 * still, 0]);
  const yMid = useTransform(scrollYProgress, [0, 1], [110 * still, 0]);
  const yMid2 = useTransform(scrollYProgress, [0, 1], [140 * still, 0]);
  const yNear = useTransform(scrollYProgress, [0, 1], [60 * still, 0]);
  const yClouds = useTransform(scrollYProgress, [0, 1], [-30 * still, 20 * still]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative h-44 overflow-hidden bg-[linear-gradient(to_bottom,#ffffff_0%,#d7e3f1_26%,#a9c0dc_48%,#e9c3ae_70%,#f0b894_84%)] sm:h-64 lg:h-80"
    >
      <motion.div style={{ y: yClouds }} className="absolute inset-0">
        <div className={`footer-clouds absolute top-[12%] left-0 h-24 w-[200%] ${reduced ? "" : "animate-[cloud-drift_90s_linear_infinite]"}`} />
        <div
          className={`footer-clouds footer-clouds--thin absolute top-[34%] left-0 h-16 w-[200%] opacity-70 ${reduced ? "" : "animate-[cloud-drift_140s_linear_infinite_reverse]"}`}
        />
      </motion.div>

      {[
        { d: FAR, y: yFar, fill: "#9db3cf", snow: true },
        { d: MID, y: yMid, fill: "#5b7ca5" },
        { d: MID2, y: yMid2, fill: "#2f507c" },
        { d: NEAR, y: yNear, fill: "var(--navy)" },
      ].map((layer, i) => (
        <motion.svg
          key={i}
          style={{ y: layer.y }}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-x-0 bottom-0 h-full w-full"
        >
          {layer.snow ? (
            <>
              <defs>
                <clipPath id="footer-rock">
                  <path d={FAR_ROCK} />
                </clipPath>
              </defs>
              <path d={layer.d} fill="#f5f8fc" />
              <path d={layer.d} fill={layer.fill} clipPath="url(#footer-rock)" />
            </>
          ) : (
            <path d={layer.d} fill={layer.fill} />
          )}
        </motion.svg>
      ))}
    </div>
  );
}
