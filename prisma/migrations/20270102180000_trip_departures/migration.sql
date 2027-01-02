-- Trip status and notes. Plain ADD COLUMNs (no table rebuild), so existing rows keep everything.
ALTER TABLE "Package" ADD COLUMN "status" TEXT NOT NULL DEFAULT 'PUBLISHED';
ALTER TABLE "Package" ADD COLUMN "travellerNotes" TEXT NOT NULL DEFAULT '[]';
ALTER TABLE "Package" ADD COLUMN "internalNotes" TEXT;

-- CreateTable
CREATE TABLE "Departure" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "packageId" TEXT NOT NULL,
    "startDate" TEXT NOT NULL,
    "reportingTime" TEXT,
    "pickupPoints" TEXT NOT NULL DEFAULT '[]',
    "seatsLeft" INTEGER,
    "priceOverride" INTEGER,
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "captainName" TEXT,
    "captainPhone" TEXT,
    "publicNote" TEXT,
    "internalNote" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Departure_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "Package" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "Departure_startDate_idx" ON "Departure"("startDate");

-- CreateIndex
CREATE UNIQUE INDEX "Departure_packageId_startDate_key" ON "Departure"("packageId", "startDate");

-- Backfill: every date already listed on a trip becomes an open departure.
INSERT OR IGNORE INTO "Departure" ("id", "packageId", "startDate", "updatedAt")
SELECT 'dep' || lower(hex(randomblob(11))), p."id", j.value, CURRENT_TIMESTAMP
FROM "Package" p, json_each(p."startDates") j
WHERE json_valid(p."startDates") AND typeof(j.value) = 'text';
