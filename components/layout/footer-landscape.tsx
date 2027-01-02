/**
 * The land behind the footer's text, continuing the mountain scene above it: green foothills,
 * farm plains, rivers that come down from the hills, merge, and fan out into a delta at the sea.
 *
 * The footer is short and wide on desktop but very tall on a phone, so one drawing would be squashed.
 * Instead the scene is generated for three shapes (phone, tablet, desktop) from the same recipe and
 * CSS shows the one that fits. No JavaScript ships: the water shimmer and waves are CSS animations,
 * switched off under prefers-reduced-motion (see globals.css).
 */

type Pt = [number, number];

type RiverSystem = {
  /** Where the main river and its tributary leave the hills (x at the top edge). */
  source: number;
  tributary: number;
  merge: Pt;
  /** Where the river starts splitting into its delta. */
  apex: Pt;
  /** Where each delta channel reaches the coast (x). */
  mouths: number[];
};

type Variant = {
  id: string;
  className: string;
  W: number;
  H: number;
  coast: number;
  meander: number;
  /** Distance between bends; longer on wide screens so the rivers swing instead of zigzag. */
  step: number;
  field: { minW: number; maxW: number; minH: number; maxH: number; row: number };
  trees: number;
  systems: RiverSystem[];
};

const VARIANTS: Variant[] = [
  {
    id: "lg",
    className: "hidden lg:block",
    W: 1440,
    H: 1000,
    coast: 800,
    meander: 46,
    step: 135,
    field: { minW: 70, maxW: 190, minH: 34, maxH: 58, row: 64 },
    trees: 46,
    systems: [
      { source: 640, tributary: 250, merge: [540, 520], apex: [560, 700], mouths: [400, 548, 690] },
      { source: 1000, tributary: 1270, merge: [1080, 480], apex: [1060, 690], mouths: [930, 1075, 1250] },
    ],
  },
  {
    id: "md",
    className: "hidden sm:block lg:hidden",
    W: 900,
    H: 1300,
    coast: 1100,
    meander: 38,
    step: 110,
    field: { minW: 55, maxW: 140, minH: 30, maxH: 50, row: 56 },
    trees: 40,
    systems: [
      { source: 300, tributary: 90, merge: [260, 620], apex: [290, 940], mouths: [170, 300, 420] },
      { source: 620, tributary: 830, merge: [680, 560], apex: [660, 930], mouths: [540, 670, 800] },
    ],
  },
  {
    id: "sm",
    className: "sm:hidden",
    W: 400,
    H: 1800,
    coast: 1475,
    meander: 30,
    step: 90,
    field: { minW: 36, maxW: 90, minH: 26, maxH: 44, row: 50 },
    trees: 34,
    systems: [{ source: 120, tributary: 320, merge: [220, 880], apex: [210, 1325], mouths: [95, 212, 330] }],
  },
];

/** Deterministic pseudo-random, so the scene is identical on every render. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Smooth curve through points (Catmull-Rom as cubic Béziers). */
function smooth(pts: Pt[]) {
  let d = `M${pts[0]![0].toFixed(1)} ${pts[0]![1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!;
    const p1 = pts[i]!;
    const p2 = pts[i + 1]!;
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** A river course through waypoints, with bends that swing side to side between them. */
function meanderPoints(waypoints: Pt[], amp: number, rand: () => number, step = 85): Pt[] {
  const out: Pt[] = [waypoints[0]!];
  let side = rand() > 0.5 ? 1 : -1;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const [x1, y1] = waypoints[i]!;
    const [x2, y2] = waypoints[i + 1]!;
    const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
    for (let k = 1; k < n; k++) {
      const t = k / n;
      // Bends fade out towards each waypoint, so joins land exactly on the other river.
      const taper = Math.sin(Math.PI * t);
      out.push([x1 + (x2 - x1) * t + side * amp * taper * (0.6 + rand() * 0.6), y1 + (y2 - y1) * t]);
      side = -side;
    }
    out.push([x2, y2]);
  }
  return out;
}

function buildScene(v: Variant) {
  const rand = seeded(97 + v.W);
  const greens = ["#2d6047", "#35694c", "#27543e", "#3a7050", "#2a5a40"];
  const fields: { d: string; fill: string; o: number }[] = [];
  const { minW, maxW, minH, maxH, row } = v.field;
  for (let y = v.H * 0.1; y < v.coast - row * 1.4; y += row) {
    let x = -minW / 2 + rand() * minW;
    while (x < v.W) {
      const w = minW + rand() * (maxW - minW);
      const h = minH + rand() * (maxH - minH);
      const skew = (rand() - 0.5) * w * 0.15;
      if (rand() > 0.3) {
        const yy = y + (rand() - 0.5) * row * 0.25;
        const j = () => ((rand() - 0.5) * h * 0.25).toFixed(0);
        fields.push({
          d: `M${(x + skew).toFixed(0)} ${yy.toFixed(0)} l${w.toFixed(0)} ${j()} L${(x + w).toFixed(0)} ${(yy + h).toFixed(0)} l${(-w).toFixed(0)} ${j()} Z`,
          fill: greens[Math.floor(rand() * greens.length)]!,
          o: 0.22 + rand() * 0.25,
        });
      }
      x += w + minW * 0.15 + rand() * minW * 0.4;
    }
  }

  const trees = Array.from({ length: v.trees }, () => ({
    x: rand() * v.W,
    y: v.H * 0.08 + rand() * (v.coast - v.H * 0.14),
    r: 5 + rand() * 6,
  }));

  const rivers: { d: string; w: number }[] = [];
  for (const s of v.systems) {
    rivers.push({ d: smooth(meanderPoints([[s.tributary, 0], s.merge], v.meander, rand, v.step)), w: 2 });
    rivers.push({ d: smooth(meanderPoints([[s.source, 0], s.merge, s.apex], v.meander, rand, v.step)), w: 3.4 });
    for (const mx of s.mouths) {
      const [ax, ay] = s.apex;
      const mid: Pt = [ax + (mx - ax) * 0.45, ay + (v.coast + 6 - ay) * 0.6];
      rivers.push({ d: smooth([s.apex, mid, [mx, v.coast + 6]]), w: Math.abs(mx - ax) < 20 ? 2.4 : 1.8 });
    }
  }

  // Coastline: gentle swell with small bulges of sand at each river mouth.
  const mouths = v.systems.flatMap((s) => s.mouths);
  const coastPts: Pt[] = [];
  const seg = v.W / 12;
  for (let x = 0; x <= v.W + 0.1; x += seg) {
    const nearMouth = mouths.some((m) => Math.abs(m - x) < seg * 0.8);
    coastPts.push([x, v.coast + (rand() - 0.5) * 14 - (nearMouth ? 8 : 0)]);
  }
  const coastline = smooth(coastPts);
  const sea = `${coastline} L${v.W} ${v.H} L0 ${v.H} Z`;

  const period = 90;
  const waves = [45, 95, 150, 215].map((dy, i) => {
    const y = v.coast + dy;
    const amp = 6 + i * 2;
    let d = `M${-period} ${y}`;
    for (let x = -period; x < v.W + period; x += period) d += ` q${period / 4} ${-amp} ${period / 2} 0 t${period / 2} 0`;
    return { d, o: 0.13 - i * 0.02, dur: `${14 + i * 5}s` };
  });

  return { fields, trees, rivers, sea, waves };
}

const SCENES = VARIANTS.map((v) => ({ v, ...buildScene(v) }));

export function FooterLandscape() {
  return (
    <>
      {SCENES.map(({ v, fields, trees, rivers, sea, waves }) => (
        <svg
          key={v.id}
          aria-hidden
          viewBox={`0 0 ${v.W} ${v.H}`}
          preserveAspectRatio="none"
          className={`pointer-events-none absolute inset-0 h-full w-full ${v.className}`}
        >
          <defs>
            <linearGradient id={`fl-land-${v.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1d4636" />
              <stop offset="0.5" stopColor="#22503d" />
              <stop offset="1" stopColor="#25543e" />
            </linearGradient>
            <linearGradient id={`fl-sea-${v.id}`} gradientUnits="userSpaceOnUse" x1="0" y1={v.coast} x2="0" y2={v.H}>
              <stop offset="0" stopColor="#1b5578" />
              <stop offset="0.4" stopColor="#153f63" />
              <stop offset="1" stopColor="#10294a" />
            </linearGradient>
            {/* Rivers appear out of the foothills rather than starting at a hard edge. */}
            <linearGradient id={`fl-fade-${v.id}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={v.H * 0.14}>
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#fff" stopOpacity="1" />
            </linearGradient>
            <mask id={`fl-mask-${v.id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={v.W} height={v.H}>
              <rect width={v.W} height={v.H} fill={`url(#fl-fade-${v.id})`} />
            </mask>
          </defs>

          <rect width={v.W} height={v.H} fill={`url(#fl-land-${v.id})`} />
          <g>
            {fields.map((f, i) => (
              <path key={i} d={f.d} fill={f.fill} opacity={f.o} />
            ))}
          </g>
          <g fill="#183d2e" opacity="0.6">
            {trees.map((t, i) => (
              <g key={i}>
                <circle cx={t.x} cy={t.y} r={t.r} />
                <circle cx={t.x + t.r * 0.9} cy={t.y + t.r * 0.35} r={t.r * 0.75} />
              </g>
            ))}
          </g>

          {/* Sand, then the sea over it, so a thin beach shows along the coast. */}
          <path d={sea} fill="#8c8a5e" opacity="0.5" transform="translate(0 -7)" />
          <path d={sea} fill={`url(#fl-sea-${v.id})`} />

          <g fill="none" strokeLinecap="round" strokeLinejoin="round" mask={`url(#fl-mask-${v.id})`}>
            {rivers.map((r, i) => (
              <path key={`bank${i}`} d={r.d} stroke="#5aa6cf" strokeOpacity="0.1" strokeWidth={r.w * 3} vectorEffect="non-scaling-stroke" />
            ))}
            {rivers.map((r, i) => (
              <path key={`water${i}`} d={r.d} stroke="#6fb6dc" strokeOpacity="0.42" strokeWidth={r.w} vectorEffect="non-scaling-stroke" />
            ))}
            {rivers.map((r, i) => (
              <path
                key={`flow${i}`}
                d={r.d}
                className="footer-river-flow"
                stroke="#d8f0fb"
                strokeOpacity="0.4"
                strokeWidth={Math.max(1, r.w - 1.4)}
                strokeDasharray="3 26"
                vectorEffect="non-scaling-stroke"
                style={{ animationDelay: `${-i * 1.3}s` }}
              />
            ))}
          </g>

          <g fill="none" stroke="#ffffff" strokeLinecap="round">
            {waves.map((w) => (
              <path
                key={w.d.slice(0, 24)}
                d={w.d}
                strokeOpacity={w.o}
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                className="footer-wave"
                style={{ animationDuration: w.dur }}
              />
            ))}
          </g>
        </svg>
      ))}
    </>
  );
}
