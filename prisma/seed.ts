import bcrypt from "bcryptjs";
import { packages } from "../lib/data/packages";
import { faqs } from "../lib/data/faqs";
import { destinations } from "../lib/data/destinations";
import { createPrismaClient } from "../lib/db-client";
import { dbTarget } from "../lib/db-target";

try {
  process.loadEnvFile(".env");
} catch {
  // .env not present, or already loaded by the caller
}

// Created after .env is loaded, so DATABASE_TARGET / TURSO_* from the file are seen.
const target = dbTarget();
const prisma = createPrismaClient();


function cheapestTrip(destinationSlug: string) {
  const prices = packages.flatMap((p) => (p.destinationSlug === destinationSlug && p.price !== undefined ? [p.price] : []));
  return prices.length ? Math.min(...prices) : null;
}

async function main() {
  const ownerName = process.env.OWNER_NAME ?? "Admin Owner";
  const ownerEmail = (process.env.OWNER_EMAIL ?? "owner@thetripi.com").trim().toLowerCase();
  // No default passwords: anything hardcoded here ends up in a public repo.
  const ownerPassword = process.env.OWNER_PASSWORD ?? "";
  if (ownerPassword && ownerPassword.length < 12) {
    throw new Error("OWNER_PASSWORD must be at least 12 characters.");
  }

  // Without OWNER_PASSWORD no login is created at all (e.g. a read-only Vercel preview).
  const owner = ownerPassword
    ? await prisma.user.upsert({
        where: { email: ownerEmail },
        update: {},
        create: {
          name: ownerName,
          email: ownerEmail,
          passwordHash: await bcrypt.hash(ownerPassword, 10),
          role: "OWNER",
        },
      })
    : null;
  if (!owner) console.warn("OWNER_PASSWORD not set: no admin login created.");

  // Demo staff login only when explicitly asked for (local development).
  const staffPassword = process.env.DEMO_STAFF_PASSWORD ?? "";
  const staff =
    staffPassword.length >= 12
      ? await prisma.user.upsert({
          where: { email: "staff@thetripi.com" },
          update: {},
          create: {
            name: "Demo Staff",
            email: "staff@thetripi.com",
            passwordHash: await bcrypt.hash(staffPassword, 10),
            role: "STAFF",
          },
        })
      : null;

  for (const p of packages) {
    await prisma.package.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        title: p.title,
        destinationSlug: p.destinationSlug,
        destinationName: p.destinationName,
        mapQuery: p.mapQuery ?? null,
        region: p.region,
        departureCity: p.departureCity,
        nights: p.nights,
        days: p.days ?? null,
        price: p.price ?? null,
        oldPrice: p.oldPrice ?? null,
        rating: p.rating ?? null,
        reviewCount: p.reviewCount,
        seatsLeft: p.seatsLeft ?? null,
        categories: JSON.stringify(p.categories),
        badge: p.badge ?? null,
        image: p.image ?? null,
        gallery: JSON.stringify(p.gallery),
        startDates: JSON.stringify(p.startDates),
        overview: p.overview ?? null,
        itinerary: JSON.stringify(p.itinerary),
        inclusions: JSON.stringify(p.inclusions),
        exclusions: JSON.stringify(p.exclusions),
        stays: JSON.stringify(p.stays),
        pricingTiers: JSON.stringify(p.pricingTiers),
        addOns: JSON.stringify(p.addOns),
        termsSlug: p.termsSlug ?? null,
      },
    });
  }

  // FAQs come from the client's sheets (lib/data/faqs.ts). Only fill an empty table, so admin edits stay.
  if ((await prisma.faq.count()) === 0) {
    for (const [i, f] of faqs.entries()) {
      await prisma.faq.create({ data: { question: f.question, answer: f.answer, category: f.category, sortOrder: i } });
    }
  }

  // Destinations became DB-backed (5bba83d) but were never seeded; without this the destination pages are empty.
  for (const [i, d] of destinations.entries()) {
    const data = {
      name: d.name,
      region: d.region,
      country: d.country,
      image: d.image ?? null,
      // "From" price = cheapest priced trip there; null until the client prices one.
      startingPrice: cheapestTrip(d.slug),
      tagline: d.tagline,
      overview: d.overview,
      bestTimeToVisit: d.bestTimeToVisit ?? null,
      sortOrder: i,
    };
    await prisma.destination.upsert({
      where: { slug: d.slug },
      create: { slug: d.slug, ...data },
      update: { startingPrice: data.startingPrice },
    });
  }

  console.log(
    `[${target.kind}] Seeded ${packages.length} trips, ${destinations.length} destinations and the FAQs; owner "${owner?.email ?? "(none: set OWNER_PASSWORD)"}", staff "${staff?.email ?? "(none: set DEMO_STAFF_PASSWORD)"}".`
);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
