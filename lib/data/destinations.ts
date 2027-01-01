export type Region = "india" | "international";

export type Destination = {
  slug: string;
  name: string;
  region: Region;
  country: string;
  image: string;
  startingPrice: number;
  tagline: string;
  overview: string;
  bestTimeToVisit: string;
};

export const destinations: Destination[] = [
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    region: "india",
    country: "India",
    image: "https://picsum.photos/seed/himachal/1200/900",
    startingPrice: 8999,
    tagline: "Snow-clad peaks, pine trails and old British hill towns.",
    overview:
      "From the mall roads of Shimla to the backpacker trail of Kasol and the high passes around Spiti, Himachal is India's most-loved mountain escape. Expect cedar forests, apple orchards, river-side campsites and quiet monasteries.",
    bestTimeToVisit: "March to June, and October to February for snow.",
  },
  {
    slug: "kerala",
    name: "Kerala",
    region: "india",
    country: "India",
    image: "https://picsum.photos/seed/kerala/1200/900",
    startingPrice: 11999,
    tagline: "Backwaters, houseboats and green hill stations.",
    overview:
      "Cruise the Alleppey backwaters on a traditional houseboat, sip fresh tea in Munnar's rolling plantations and unwind on the quiet beaches of Varkala. Kerala pairs easily with a short, relaxed itinerary.",
    bestTimeToVisit: "September to March.",
  },
  {
    slug: "jammu-and-kashmir",
    name: "Jammu & Kashmir",
    region: "india",
    country: "India",
    image: "https://picsum.photos/seed/kashmir/1200/900",
    startingPrice: 14999,
    tagline: "Shikara rides, saffron fields and snow-capped valleys.",
    overview:
      "Srinagar's houseboats, Gulmarg's gondola and Pahalgam's meadows make Kashmir one of the most photogenic trips in India. Best done as a 5-6 day circuit with a local trip captain.",
    bestTimeToVisit: "April to October; December to February for snow.",
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    region: "india",
    country: "India",
    image: "https://picsum.photos/seed/uttarakhand/1200/900",
    startingPrice: 9499,
    tagline: "River rafting, Himalayan treks and riverside camps.",
    overview:
      "Rishikesh rafting, Nainital's lakes and high-altitude treks like Kedarkantha make Uttarakhand a favourite for both first-timers and seasoned trekkers.",
    bestTimeToVisit: "March to June, September to November.",
  },
  {
    slug: "meghalaya",
    name: "Meghalaya",
    region: "india",
    country: "India",
    image: "https://picsum.photos/seed/meghalaya/1200/900",
    startingPrice: 15999,
    tagline: "Living root bridges and the wettest place on earth.",
    overview:
      "Cherrapunji's waterfalls, Dawki's crystal-clear river and Shillong's cafes make Meghalaya one of India's most underrated group-trip destinations.",
    bestTimeToVisit: "October to April.",
  },
  {
    slug: "goa",
    name: "Goa",
    region: "india",
    country: "India",
    image: "https://picsum.photos/seed/goa/1200/900",
    startingPrice: 7999,
    tagline: "Beaches, beach shacks and weekend energy.",
    overview:
      "North Goa's party strip or South Goa's quiet shacks — either way, it's the easiest long weekend in the country.",
    bestTimeToVisit: "November to February.",
  },
  {
    slug: "thailand",
    name: "Thailand",
    region: "international",
    country: "Thailand",
    image: "https://picsum.photos/seed/thailand/1200/900",
    startingPrice: 24999,
    tagline: "Temples, islands and the best street food in Southeast Asia.",
    overview:
      "Bangkok's temples and night markets, Phuket and Krabi's islands — Thailand remains the easiest, best-value international trip for first-time travellers.",
    bestTimeToVisit: "November to March.",
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    region: "international",
    country: "Vietnam",
    image: "https://picsum.photos/seed/vietnam/1200/900",
    startingPrice: 32999,
    tagline: "Halong Bay cruises and a street-food capital.",
    overview:
      "Cruise past Halong Bay's limestone karsts, explore Hanoi's old quarter and relax on Da Nang's beaches on this increasingly popular group-trip circuit.",
    bestTimeToVisit: "October to April.",
  },
  {
    slug: "indonesia",
    name: "Bali, Indonesia",
    region: "international",
    country: "Indonesia",
    image: "https://picsum.photos/seed/bali/1200/900",
    startingPrice: 34999,
    tagline: "Rice terraces, temples and beach clubs.",
    overview:
      "Ubud's rice terraces, Uluwatu's cliffside temples and Canggu's beach clubs make Bali a favourite for both honeymooners and groups.",
    bestTimeToVisit: "April to October.",
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    region: "international",
    country: "Malaysia",
    image: "https://picsum.photos/seed/malaysia/1200/900",
    startingPrice: 28999,
    tagline: "Twin towers, rainforests and island beaches.",
    overview:
      "Kuala Lumpur's skyline, Genting's hill station and Langkawi's beaches make for a well-rounded short international trip.",
    bestTimeToVisit: "Year-round; drier December to February.",
  },
  {
    slug: "singapore",
    name: "Singapore",
    region: "international",
    country: "Singapore",
    image: "https://picsum.photos/seed/singapore/1200/900",
    startingPrice: 37999,
    tagline: "A clean, easy first international trip.",
    overview:
      "Gardens by the Bay, Sentosa and Marina Bay Sands make Singapore one of the most convenient short-haul international destinations.",
    bestTimeToVisit: "Year-round.",
  },
  {
    slug: "nepal",
    name: "Nepal",
    region: "international",
    country: "Nepal",
    image: "https://picsum.photos/seed/nepal/1200/900",
    startingPrice: 15999,
    tagline: "Himalayan views without the long-haul flight.",
    overview:
      "Pokhara's lakes, Kathmandu's temples and easy Himalayan viewpoints make Nepal the most accessible international mountain trip from India.",
    bestTimeToVisit: "October to December, March to May.",
  },
];

export function getDestinationBySlug(slug: string) {
  return destinations.find((d) => d.slug === slug);
}

export function getDestinationsByRegion(region: Region) {
  return destinations.filter((d) => d.region === region);
}
