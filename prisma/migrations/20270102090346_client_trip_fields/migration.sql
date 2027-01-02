-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Package" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "destinationSlug" TEXT NOT NULL,
    "destinationName" TEXT NOT NULL,
    "mapQuery" TEXT,
    "region" TEXT NOT NULL,
    "departureCity" TEXT NOT NULL,
    "nights" INTEGER NOT NULL,
    "days" INTEGER,
    "price" INTEGER,
    "oldPrice" INTEGER,
    "rating" REAL,
    "reviewCount" INTEGER NOT NULL DEFAULT 0,
    "seatsLeft" INTEGER,
    "categories" TEXT NOT NULL,
    "badge" TEXT,
    "image" TEXT,
    "gallery" TEXT NOT NULL,
    "startDates" TEXT NOT NULL,
    "overview" TEXT,
    "itinerary" TEXT NOT NULL,
    "inclusions" TEXT NOT NULL,
    "exclusions" TEXT NOT NULL,
    "stays" TEXT NOT NULL DEFAULT '[]',
    "pricingTiers" TEXT NOT NULL DEFAULT '[]',
    "addOns" TEXT NOT NULL DEFAULT '[]',
    "termsSlug" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Package" ("badge", "categories", "createdAt", "days", "departureCity", "destinationName", "destinationSlug", "exclusions", "gallery", "id", "image", "inclusions", "itinerary", "mapQuery", "nights", "oldPrice", "overview", "price", "rating", "region", "reviewCount", "seatsLeft", "slug", "startDates", "title", "updatedAt") SELECT "badge", "categories", "createdAt", "days", "departureCity", "destinationName", "destinationSlug", "exclusions", "gallery", "id", "image", "inclusions", "itinerary", "mapQuery", "nights", "oldPrice", "overview", "price", "rating", "region", "reviewCount", "seatsLeft", "slug", "startDates", "title", "updatedAt" FROM "Package";
DROP TABLE "Package";
ALTER TABLE "new_Package" RENAME TO "Package";
CREATE UNIQUE INDEX "Package_slug_key" ON "Package"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- The 11 sample trips are replaced by the client's own trips (seeded from lib/data/packages.ts).
DELETE FROM "Package" WHERE "slug" IN (
  'bali-honeymoon-special', 'bangkok-phuket-explorer', 'goa-beach-weekend', 'halong-bay-hanoi',
  'kashmir-great-lakes', 'meghalaya-root-bridges', 'munnar-alleppey-backwaters', 'pokhara-kathmandu',
  'rishikesh-weekend-rafting', 'spiti-valley-circuit', 'vaishno-devi-amritsar-yatra'
);
