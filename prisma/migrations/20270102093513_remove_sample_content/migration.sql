-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Destination" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "image" TEXT,
    "startingPrice" INTEGER,
    "tagline" TEXT NOT NULL,
    "overview" TEXT NOT NULL,
    "bestTimeToVisit" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Destination" ("bestTimeToVisit", "country", "createdAt", "id", "image", "name", "overview", "region", "slug", "sortOrder", "startingPrice", "tagline") SELECT "bestTimeToVisit", "country", "createdAt", "id", "image", "name", "overview", "region", "slug", "sortOrder", "startingPrice", "tagline" FROM "Destination";
DROP TABLE "Destination";
ALTER TABLE "new_Destination" RENAME TO "Destination";
CREATE UNIQUE INDEX "Destination_slug_key" ON "Destination"("slug");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- Sample content removed: only the client's own data stays on the site.
-- Each statement names the exact sample records, so anything added through the admin panel is kept.
DELETE FROM "Review" WHERE "name" IN ('Ananya Rao', 'Karthik Menon', 'Priya & Arjun', 'Rohit Sharma', 'Neha Gupta', 'Siddharth Iyer');
DELETE FROM "Blog" WHERE "slug" IN ('spiti-valley-travel-guide', 'bali-vs-thailand-honeymoon', 'packing-list-himalayan-trek');
DELETE FROM "Category" WHERE "name" IN ('Destination Guide', 'Travel Tips') AND NOT EXISTS (SELECT 1 FROM "Blog" WHERE "Blog"."category" = "Category"."name");
DELETE FROM "GalleryImage" WHERE "imageUrl" LIKE 'https://upload.wikimedia.org/%' OR "imageUrl" LIKE 'https://thumb.wikimedia.org/%';
DELETE FROM "Lead" WHERE "phone" IN ('9845012345', '9900112233', '9811223344', '9876543210', '9823456789') AND ("email" IS NULL OR "email" LIKE '%@example.com');
DELETE FROM "Destination" WHERE "slug" IN ('kerala', 'jammu-and-kashmir', 'meghalaya', 'goa', 'thailand', 'vietnam', 'indonesia', 'malaysia', 'singapore', 'nepal');
-- The remaining two destinations lose their sample photo, price and season; the seed refills them from the client's trips.
UPDATE "Destination" SET "image" = NULL, "startingPrice" = NULL, "bestTimeToVisit" = NULL WHERE "slug" IN ('himachal-pradesh', 'uttarakhand');

-- "Chalo Phadon Mein" is spelled "Chalo Pahadon Mein".
UPDATE "Package" SET "slug" = 'chalo-pahadon-mein', "title" = 'Chalo Pahadon Mein' WHERE "slug" = 'chalo-phadon-mein';

-- Replace the sample destination copy with the client's trip facts (one-off; admin edits after this are kept).
UPDATE "Destination" SET "tagline" = 'Manali, Shimla, Kangra, Kasol and Jibhi, leaving from Delhi.', "overview" = 'Five group trips from Delhi by AC Traveller: Full on Himachal, Chalo Pahadon Mein, YOLO in Himachal, Dil Se Manali and Weekend at Manali.' WHERE "slug" = 'himachal-pradesh';
UPDATE "Destination" SET "tagline" = 'Haridwar, Guptkashi, Chopta, Mussoorie, Nainital and Jim Corbett, leaving from Delhi.', "overview" = 'Two group trips from Delhi by AC Traveller: Kedarnath & Tungnath Chopta and The Uttarakhand Tour.' WHERE "slug" = 'uttarakhand';
