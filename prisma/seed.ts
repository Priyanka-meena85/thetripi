import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { blogs } from "../lib/data/blogs";
import { packages } from "../lib/data/packages";

try {
  process.loadEnvFile(".env");
} catch {
  // .env not present, or already loaded by the caller
}

const prisma = new PrismaClient({ adapter: new PrismaBetterSqlite3({ url: "file:./dev.db" }) });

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
  const ownerPassword = process.env.OWNER_PASSWORD ?? "owner123";

  const ownerPasswordHash = await bcrypt.hash(ownerPassword, 10);
  const owner = await prisma.user.upsert({
    where: { email: ownerEmail },
    update: {},
    create: { name: ownerName, email: ownerEmail, passwordHash: ownerPasswordHash, role: "OWNER" },
  });

  const staffPasswordHash = await bcrypt.hash("staff123", 10);
  const staff = await prisma.user.upsert({
    where: { email: "staff@thetripi.com" },
    update: {},
    create: { name: "Priya Nair", email: "staff@thetripi.com", passwordHash: staffPasswordHash, role: "STAFF" },
  });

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
        assignedToId: i % 2 === 0 ? staff.id : null,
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
        days: p.days,
        price: p.price,
        oldPrice: p.oldPrice ?? null,
        rating: p.rating,
        reviewCount: p.reviewCount,
        seatsLeft: p.seatsLeft ?? null,
        categories: JSON.stringify(p.categories),
        badge: p.badge ?? null,
        image: p.image,
        gallery: JSON.stringify(p.gallery),
        startDates: JSON.stringify(p.startDates),
        overview: p.overview,
        itinerary: JSON.stringify(p.itinerary),
        inclusions: JSON.stringify(p.inclusions),
        exclusions: JSON.stringify(p.exclusions),
      },
    });
  }

  console.log(
    `Seeded ${blogs.length} blogs, ${packages.length} packages, owner "${owner.email}", staff "${staff.email}", and demo leads.`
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
