export type Region = "india" | "international";

export type Destination = {
  slug: string;
  name: string;
  region: Region;
  country: string;
  image?: string;
  /** Filled by the seed from the lowest priced trip here; undefined = on request. */
  startingPrice?: number;
  tagline: string;
  overview: string;
  bestTimeToVisit?: string;
};

/** Only the places the client's trips go to. Text is built from those trips, not written as sample copy. */
export const destinations: Destination[] = [
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    region: "india",
    country: "India",
    tagline: "Manali, Shimla, Kangra, Kasol and Jibhi, leaving from Delhi.",
    overview:
      "Five group trips from Delhi by AC Traveller: Full on Himachal, Chalo Pahadon Mein, YOLO in Himachal, Dil Se Manali and Weekend at Manali.",
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    region: "india",
    country: "India",
    tagline: "Haridwar, Guptkashi, Chopta, Auli, Mussoorie, Nainital and Jim Corbett, leaving from Delhi.",
    overview: "Three group trips from Delhi: Kedarnath & Tungnath Chopta, The Uttarakhand Tour and Auli Weekend.",
  },
];
