-- Days & nights from the client's "DAY TO DAY PLAN FOR TRIPS" (2 Jan 2027), in their counting
-- (nights include the overnight journeys). YOLO in Himachal isn't in that sheet; unchanged.
UPDATE "Package" SET "days" = 7, "nights" = 8 WHERE "slug" = 'full-on-himachal';
UPDATE "Package" SET "days" = 3, "nights" = 4 WHERE "slug" = 'dil-se-manali';
UPDATE "Package" SET "days" = 5, "nights" = 6 WHERE "slug" = 'chalo-pahadon-mein';
UPDATE "Package" SET "days" = 3, "nights" = 3 WHERE "slug" = 'weekend-at-manali';
UPDATE "Package" SET "days" = 5, "nights" = 5 WHERE "slug" = 'kedarnath-tungnath-chopta';
UPDATE "Package" SET "days" = 7, "nights" = 6 WHERE "slug" = 'the-uttarakhand-tour';

-- Uttarakhand now has Auli Weekend too (the trip itself is created by the seed). Only if unedited.
UPDATE "Destination" SET
  "tagline" = 'Haridwar, Guptkashi, Chopta, Auli, Mussoorie, Nainital and Jim Corbett, leaving from Delhi.',
  "overview" = 'Three group trips from Delhi: Kedarnath & Tungnath Chopta, The Uttarakhand Tour and Auli Weekend.'
WHERE "slug" = 'uttarakhand'
  AND "overview" = 'Two group trips from Delhi by AC Traveller: Kedarnath & Tungnath Chopta and The Uttarakhand Tour.';
