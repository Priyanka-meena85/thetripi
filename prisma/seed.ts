import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { blogs } from "../lib/data/blogs";
import { packages } from "../lib/data/packages";
import { reviews } from "../lib/data/reviews";
import { destinations } from "../lib/data/destinations";

try {
  process.loadEnvFile(".env");
} catch {
  // .env not present, or already loaded by the caller
}

const prisma = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: "file:./dev.db" }) });

const GALLERY_MOMENTS = [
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

const DEMO_LEADS = [
  {
    name: "Ananya Rao",
    phone: "9845012345",
    email: "ananya.rao@example.com",
    message: "Interested in the Spiti Valley circuit for a group of 6 in June.",
    source: "package-spiti-valley-circuit",
    packageSlug: "spiti-valley-circuit",
    status: "CONVERTED",
  },
  {
    name: "Karthik Menon",
    phone: "9900112233",
    email: "karthik.menon@example.com",
    message: "Need a quote for Munnar + Alleppey backwaters, 4 adults.",
    source: "package-munnar-alleppey-backwaters",
    packageSlug: "munnar-alleppey-backwaters",
    status: "CONTACTED",
  },
  {
    name: "Rohit Sharma",
    phone: "9811223344",
    email: "rohit.sharma@example.com",
    message: "Looking for a weekend Goa trip for 3 friends next month.",
    source: "package-goa-beach-weekend",
    packageSlug: "goa-beach-weekend",
    status: "NEW",
  },
  {
    name: "Neha Gupta",
    phone: "9876543210",
    email: "neha.gupta@example.com",
    message: "Can you share the itinerary for Bangkok-Phuket explorer?",
    source: "contact-page",
    packageSlug: "bangkok-phuket-explorer",
    status: "NEW",
  },
  {
    name: "Siddharth Iyer",
    phone: "9823456789",
    email: null,
    message: "Honeymoon package to Bali, looking for late-May dates.",
    source: "package-bali-honeymoon-special",
    packageSlug: "bali-honeymoon-special",
    status: "LOST",
  },
];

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
            name: "Priya Nair",
            email: "staff@thetripi.com",
            passwordHash: await bcrypt.hash(staffPassword, 10),
            role: "STAFF",
          },
        })
      : null;

  for (const [i, lead] of DEMO_LEADS.entries()) {
    const existing = await prisma.lead.findFirst({ where: { phone: lead.phone } });
    if (existing) continue;
    await prisma.lead.create({
      data: {
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        message: lead.message,
        source: lead.source,
        packageSlug: lead.packageSlug,
        status: lead.status,
        assignedToId: staff && i % 2 === 0 ? staff.id : null,
      },
    });
  }
  const categoryNames = [...new Set(blogs.map((b) => b.category))];
  for (const name of categoryNames) {
    await prisma.category.upsert({ where: { name }, update: {}, create: { name } });
  }

  for (const b of blogs) {
    await prisma.blog.upsert({
      where: { slug: b.slug },
      update: {
        category: b.category,
        author: b.author,
        content: b.content,
      },
      create: {
        slug: b.slug,
        title: b.title,
        excerpt: b.excerpt,
        category: b.category,
        author: b.author,
        image: b.image,
        date: b.date,
        readTime: b.readTime,
        tags: JSON.stringify(b.tags),
        content: b.content,
      },
    });
  }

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

  for (const r of reviews) {
    const existing = await prisma.review.findFirst({ where: { name: r.name, destination: r.destination } });
    if (existing) continue;
    await prisma.review.create({
      data: {
        name: r.name,
        rating: r.rating,
        text: r.text,
        destination: r.destination,
        tripDate: r.tripDate,
        verified: r.verified,
        isVideo: r.isVideo ?? false,
        avatarSeed: r.avatarSeed,
      },
    });
  }

  for (const [i, moment] of GALLERY_MOMENTS.entries()) {
    const existing = await prisma.galleryImage.findFirst({ where: { imageUrl: moment.url } });
    if (existing) continue;
    await prisma.galleryImage.create({ data: { imageUrl: moment.url, sortOrder: i } });
  }

  // Destinations became DB-backed (5bba83d) but were never seeded; without this the destination pages are empty.
  for (const [i, d] of destinations.entries()) {
    const data = {
      name: d.name,
      region: d.region,
      country: d.country,
      image: d.image,
      startingPrice: d.startingPrice,
      tagline: d.tagline,
      overview: d.overview,
      bestTimeToVisit: d.bestTimeToVisit,
      sortOrder: i,
    };
    await prisma.destination.upsert({ where: { slug: d.slug }, create: { slug: d.slug, ...data }, update: {} });
  }

  console.log(
    `Seeded ${blogs.length} blogs, ${packages.length} packages, ${reviews.length} reviews, ${GALLERY_MOMENTS.length} gallery images, owner "${owner?.email ?? "(none: set OWNER_PASSWORD)"}", staff "${staff?.email ?? "(none: set DEMO_STAFF_PASSWORD)"}", and demo leads.`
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
