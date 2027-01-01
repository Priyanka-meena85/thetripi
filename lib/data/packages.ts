import type { Region } from "./destinations";

export type TripCategory =
  | "weekend"
  | "group"
  | "honeymoon"
  | "family"
  | "trek"
  | "bike"
  | "corporate"
  | "religious";

export const CATEGORY_LABELS: Record<TripCategory, string> = {
  weekend: "Weekend",
  group: "Group",
  honeymoon: "Honeymoon",
  family: "Family",
  trek: "Adventure",
  bike: "Bike",
  corporate: "Corporate",
  religious: "Religious",
};

export type ItineraryDay = { day: number; title: string; description: string };

export type TravelPackage = {
  slug: string;
  title: string;
  destinationSlug: string;
  destinationName: string;
  region: Region;
  /** Primary city this departure is organised from (shown on cards and used as a search filter). */
  departureCity: string;
  nights: number;
  days: number;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  seatsLeft?: number;
  categories: TripCategory[];
  badge?: "Best Seller" | "Early Bird" | "New" | "Limited Seats";
  image: string;
  gallery: string[];
  startDates: string[];
  overview: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
};

export const packages: TravelPackage[] = [
  {
    slug: "spiti-valley-circuit",
    title: "Spiti Valley Circuit",
    destinationSlug: "himachal-pradesh",
    destinationName: "Himachal Pradesh",
    region: "india",
    departureCity: "Delhi",
    nights: 6,
    days: 7,
    price: 17999,
    oldPrice: 21999,
    rating: 4.9,
    reviewCount: 212,
    seatsLeft: 4,
    categories: ["group", "trek"],
    badge: "Best Seller",
    image: "https://picsum.photos/seed/spiti-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/spiti-1/900/600",
      "https://picsum.photos/seed/spiti-2/900/600",
      "https://picsum.photos/seed/spiti-3/900/600",
      "https://picsum.photos/seed/spiti-4/900/600",
    ],
    startDates: ["2027-01-09", "2027-01-23", "2027-02-06", "2027-02-20"],
    overview:
      "A 7-day circuit through Spiti's high-altitude monasteries, Chandratal lake and the villages of Kaza and Tabo — small groups, camping and guesthouses, one trip captain throughout.",
    itinerary: [
      { day: 1, title: "Shimla to Kalpa", description: "Drive through apple orchards to Kalpa, overnight with Kinner Kailash views." },
      { day: 2, title: "Kalpa to Nako", description: "Cross into the cold desert via Nako lake." },
      { day: 3, title: "Nako to Kaza", description: "Visit Dhankar monastery en route to Kaza." },
      { day: 4, title: "Kaza local sightseeing", description: "Key monastery, Kibber village and Chicham bridge." },
      { day: 5, title: "Chandratal camping", description: "Drive to Chandratal and camp by the moon lake." },
      { day: 6, title: "Chandratal to Manali", description: "Cross Kunzum and Rohtang to Manali." },
      { day: 7, title: "Departure", description: "Manali mall road and onward journey." },
    ],
    inclusions: ["6 nights stay", "All meals", "Private transport", "Trip captain", "Permits"],
    exclusions: ["Flights/train to Shimla", "Personal expenses", "Travel insurance"],
  },
  {
    slug: "munnar-alleppey-backwaters",
    title: "Munnar & Alleppey Backwaters",
    destinationSlug: "kerala",
    destinationName: "Kerala",
    region: "india",
    departureCity: "Kochi",
    nights: 4,
    days: 5,
    price: 13999,
    oldPrice: 16499,
    rating: 4.8,
    reviewCount: 168,
    seatsLeft: 8,
    categories: ["honeymoon", "family"],
    badge: "Best Seller",
    image: "https://picsum.photos/seed/munnar-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/munnar-1/900/600",
      "https://picsum.photos/seed/munnar-2/900/600",
      "https://picsum.photos/seed/munnar-3/900/600",
    ],
    startDates: ["2027-01-12", "2027-01-26", "2027-02-09"],
    overview:
      "Tea gardens in Munnar followed by an overnight houseboat cruise through the Alleppey backwaters — an easy, scenic 5-day trip suited to couples and families.",
    itinerary: [
      { day: 1, title: "Arrival, Munnar", description: "Cochin to Munnar, tea garden walk." },
      { day: 2, title: "Munnar sightseeing", description: "Eravikulam National Park, Mattupetty dam." },
      { day: 3, title: "Munnar to Thekkady", description: "Spice plantation visit, optional boat safari." },
      { day: 4, title: "Thekkady to Alleppey", description: "Check into the houseboat, overnight cruise." },
      { day: 5, title: "Departure", description: "Disembark and transfer to Cochin airport." },
    ],
    inclusions: ["4 nights stay incl. houseboat", "Breakfast & dinner", "Private car", "Sightseeing"],
    exclusions: ["Flights", "Lunch", "Entry tickets"],
  },
  {
    slug: "kashmir-great-lakes",
    title: "Srinagar, Gulmarg & Pahalgam",
    destinationSlug: "jammu-and-kashmir",
    destinationName: "Jammu & Kashmir",
    region: "india",
    departureCity: "Delhi",
    nights: 5,
    days: 6,
    price: 18999,
    rating: 4.9,
    reviewCount: 134,
    seatsLeft: 6,
    categories: ["honeymoon", "family", "group"],
    image: "https://picsum.photos/seed/kashmir-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/kashmir-1/900/600",
      "https://picsum.photos/seed/kashmir-2/900/600",
      "https://picsum.photos/seed/kashmir-3/900/600",
    ],
    startDates: ["2027-01-16", "2027-02-02", "2027-02-18"],
    overview:
      "Shikara rides on Dal Lake, the Gulmarg gondola and the meadows of Pahalgam, with a night on a houseboat.",
    itinerary: [
      { day: 1, title: "Arrival Srinagar", description: "Houseboat check-in, evening shikara ride." },
      { day: 2, title: "Gulmarg day trip", description: "Gondola ride (phase 1 & 2, subject to weather)." },
      { day: 3, title: "Srinagar to Pahalgam", description: "Betaab valley and Aru valley." },
      { day: 4, title: "Pahalgam sightseeing", description: "Chandanwari, local sightseeing." },
      { day: 5, title: "Pahalgam to Srinagar", description: "Mughal gardens, local market." },
      { day: 6, title: "Departure", description: "Transfer to Srinagar airport." },
    ],
    inclusions: ["5 nights stay incl. houseboat", "Breakfast & dinner", "Private transport", "Trip captain"],
    exclusions: ["Flights", "Gondola tickets", "Lunch"],
  },
  {
    slug: "vaishno-devi-amritsar-yatra",
    title: "Vaishno Devi & Amritsar Darshan Yatra",
    destinationSlug: "jammu-and-kashmir",
    destinationName: "Jammu & Kashmir",
    region: "india",
    departureCity: "Delhi",
    nights: 4,
    days: 5,
    price: 10999,
    oldPrice: 12999,
    rating: 4.8,
    reviewCount: 156,
    seatsLeft: 14,
    categories: ["religious", "group", "family"],
    badge: "Best Seller",
    image: "https://picsum.photos/seed/vaishnodevi-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/vaishnodevi-1/900/600",
      "https://picsum.photos/seed/amritsar-1/900/600",
    ],
    startDates: ["2027-01-13", "2027-01-29", "2027-02-14"],
    overview:
      "A guided yatra covering the Vaishno Devi shrine trek and an evening at the Golden Temple and Wagah Border, with comfortable stays and a dedicated trip captain throughout.",
    itinerary: [
      { day: 1, title: "Arrival, Jammu", description: "Check-in and rest ahead of the yatra." },
      { day: 2, title: "Katra to Bhawan", description: "Trek or pony ride to the Vaishno Devi shrine." },
      { day: 3, title: "Darshan & return to Katra", description: "Early darshan, descend and rest." },
      { day: 4, title: "Katra to Amritsar", description: "Golden Temple evening visit and langar." },
      { day: 5, title: "Wagah Border & departure", description: "Retreat ceremony, transfer to onward journey." },
    ],
    inclusions: ["4 nights stay", "All meals", "Private transport", "Trip captain", "Helicopter/pony assistance on request"],
    exclusions: ["Flights/train to Jammu", "Personal expenses", "Helicopter ticket cost"],
  },
  {
    slug: "rishikesh-weekend-rafting",
    title: "Rishikesh Rafting Weekend",
    destinationSlug: "uttarakhand",
    destinationName: "Uttarakhand",
    region: "india",
    departureCity: "Delhi",
    nights: 2,
    days: 3,
    price: 6499,
    oldPrice: 7999,
    rating: 4.7,
    reviewCount: 301,
    seatsLeft: 12,
    categories: ["weekend", "group"],
    badge: "Limited Seats",
    image: "https://picsum.photos/seed/rishikesh-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/rishikesh-1/900/600",
      "https://picsum.photos/seed/rishikesh-2/900/600",
    ],
    startDates: ["2027-01-10", "2027-01-17", "2027-01-24", "2027-01-31"],
    overview:
      "A quick riverside weekend — grade 2-3 rafting, a riverside camp with bonfire, and a short trek to Neer Garh waterfall.",
    itinerary: [
      { day: 1, title: "Arrival & camp", description: "Check-in at riverside camp, evening bonfire." },
      { day: 2, title: "Rafting & waterfall trek", description: "16km rafting stretch, Neer Garh waterfall hike." },
      { day: 3, title: "Departure", description: "Laxman Jhula visit and onward journey." },
    ],
    inclusions: ["2 nights camping", "All meals", "Rafting gear & guide", "Bonfire"],
    exclusions: ["Transport to Rishikesh", "Personal expenses"],
  },
  {
    slug: "meghalaya-root-bridges",
    title: "Shillong, Cherrapunji & Dawki",
    destinationSlug: "meghalaya",
    destinationName: "Meghalaya",
    region: "india",
    departureCity: "Guwahati",
    nights: 5,
    days: 6,
    price: 21999,
    rating: 4.8,
    reviewCount: 97,
    seatsLeft: 5,
    categories: ["group", "trek"],
    badge: "New",
    image: "https://picsum.photos/seed/meghalaya-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/meghalaya-1/900/600",
      "https://picsum.photos/seed/meghalaya-2/900/600",
    ],
    startDates: ["2027-01-14", "2027-01-28"],
    overview:
      "Living root bridges, Nohkalikai falls and a crystal-clear river crossing at Dawki — a 6-day northeast circuit.",
    itinerary: [
      { day: 1, title: "Arrival Shillong", description: "Umiam lake, local market." },
      { day: 2, title: "Cherrapunji", description: "Nohkalikai falls, Mawsmai caves." },
      { day: 3, title: "Double-decker root bridge trek", description: "Trek to Nongriat village." },
      { day: 4, title: "Dawki", description: "River crossing, Mawlynnong village." },
      { day: 5, title: "Shillong local", description: "Cafes and viewpoints." },
      { day: 6, title: "Departure", description: "Transfer to Guwahati airport." },
    ],
    inclusions: ["5 nights stay", "Breakfast & dinner", "Private transport", "Trip captain", "Trek guide"],
    exclusions: ["Flights to Guwahati", "Lunch", "Entry tickets"],
  },
  {
    slug: "goa-beach-weekend",
    title: "North Goa Beach Weekend",
    destinationSlug: "goa",
    destinationName: "Goa",
    region: "india",
    departureCity: "Mumbai",
    nights: 2,
    days: 3,
    price: 5999,
    oldPrice: 7499,
    rating: 4.6,
    reviewCount: 423,
    seatsLeft: 15,
    categories: ["weekend", "group"],
    badge: "Best Seller",
    image: "https://picsum.photos/seed/goa-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/goa-1/900/600",
      "https://picsum.photos/seed/goa-2/900/600",
    ],
    startDates: ["2027-01-15", "2027-01-22", "2027-01-29", "2027-02-05"],
    overview:
      "Baga, Anjuna and Vagator beaches by day, beach shacks and a sunset cruise by evening.",
    itinerary: [
      { day: 1, title: "Arrival, North Goa", description: "Baga & Calangute beach, check-in." },
      { day: 2, title: "Beach hopping & cruise", description: "Anjuna flea market, sunset river cruise." },
      { day: 3, title: "Departure", description: "Fort Aguada and onward journey." },
    ],
    inclusions: ["2 nights stay", "Breakfast", "Airport transfers", "Sunset cruise"],
    exclusions: ["Flights", "Water sports", "Lunch & dinner"],
  },
  {
    slug: "bangkok-phuket-explorer",
    title: "Bangkok & Phuket Explorer",
    destinationSlug: "thailand",
    destinationName: "Thailand",
    region: "international",
    departureCity: "Delhi",
    nights: 6,
    days: 7,
    price: 42999,
    oldPrice: 48999,
    rating: 4.8,
    reviewCount: 189,
    seatsLeft: 6,
    categories: ["group", "honeymoon"],
    badge: "Best Seller",
    image: "https://picsum.photos/seed/bangkok-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/bangkok-1/900/600",
      "https://picsum.photos/seed/phuket-1/900/600",
      "https://picsum.photos/seed/phuket-2/900/600",
    ],
    startDates: ["2027-01-18", "2027-02-01", "2027-02-15"],
    overview:
      "3 nights in Bangkok's temples and night markets, followed by 3 nights on Phuket's beaches with an island-hopping day trip.",
    itinerary: [
      { day: 1, title: "Arrival Bangkok", description: "Check-in, Asiatique night market." },
      { day: 2, title: "Bangkok city tour", description: "Grand Palace, Wat Arun, river cruise." },
      { day: 3, title: "Fly to Phuket", description: "Check-in, Patong beach." },
      { day: 4, title: "Phi Phi island day trip", description: "Snorkelling and island hopping." },
      { day: 5, title: "Phuket leisure", description: "Free day or optional excursions." },
      { day: 6, title: "Phuket local", description: "Old town, viewpoints." },
      { day: 7, title: "Departure", description: "Transfer to airport." },
    ],
    inclusions: ["6 nights stay", "Daily breakfast", "Domestic flight Bangkok-Phuket", "Island day trip", "Visa assistance"],
    exclusions: ["International flights", "Thailand visa fee", "Lunch & dinner"],
  },
  {
    slug: "halong-bay-hanoi",
    title: "Hanoi & Halong Bay Cruise",
    destinationSlug: "vietnam",
    destinationName: "Vietnam",
    region: "international",
    departureCity: "Delhi",
    nights: 5,
    days: 6,
    price: 48999,
    rating: 4.9,
    reviewCount: 76,
    seatsLeft: 4,
    categories: ["group", "honeymoon"],
    badge: "New",
    image: "https://picsum.photos/seed/halong-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/halong-1/900/600",
      "https://picsum.photos/seed/hanoi-1/900/600",
    ],
    startDates: ["2027-01-20", "2027-02-10"],
    overview:
      "An overnight cruise through Halong Bay's limestone karsts, Hanoi's old quarter and a day in Ninh Binh's rice paddies.",
    itinerary: [
      { day: 1, title: "Arrival Hanoi", description: "Old quarter walk, street food tour." },
      { day: 2, title: "Ninh Binh day trip", description: "Tam Coc boat ride, Mua cave viewpoint." },
      { day: 3, title: "Halong Bay cruise", description: "Board overnight cruise, kayaking." },
      { day: 4, title: "Cruise to Hanoi", description: "Cave visit, return to Hanoi." },
      { day: 5, title: "Hanoi leisure", description: "Temple of Literature, lake walk." },
      { day: 6, title: "Departure", description: "Transfer to airport." },
    ],
    inclusions: ["5 nights incl. cruise cabin", "Daily breakfast", "Halong Bay cruise meals", "Visa assistance"],
    exclusions: ["International flights", "Vietnam visa fee", "Lunch & dinner (except cruise)"],
  },
  {
    slug: "bali-honeymoon-special",
    title: "Bali Honeymoon Special",
    destinationSlug: "indonesia",
    destinationName: "Bali, Indonesia",
    region: "international",
    departureCity: "Mumbai",
    nights: 5,
    days: 6,
    price: 54999,
    oldPrice: 62999,
    rating: 4.9,
    reviewCount: 145,
    seatsLeft: 9,
    categories: ["honeymoon"],
    badge: "Best Seller",
    image: "https://picsum.photos/seed/bali-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/bali-1/900/600",
      "https://picsum.photos/seed/bali-2/900/600",
      "https://picsum.photos/seed/bali-3/900/600",
    ],
    startDates: ["2027-01-25", "2027-02-08", "2027-02-22"],
    overview:
      "Ubud's rice terraces and a private pool villa, Uluwatu's cliffside temple at sunset, and a day on Nusa Penida.",
    itinerary: [
      { day: 1, title: "Arrival, Ubud", description: "Private pool villa check-in." },
      { day: 2, title: "Ubud sightseeing", description: "Tegalalang rice terrace, monkey forest." },
      { day: 3, title: "Ubud to Seminyak", description: "Check-in, beach club evening." },
      { day: 4, title: "Nusa Penida day trip", description: "Kelingking beach, Angel's billabong." },
      { day: 5, title: "Uluwatu sunset", description: "Cliffside temple, Kecak dance." },
      { day: 6, title: "Departure", description: "Transfer to airport." },
    ],
    inclusions: ["5 nights incl. private pool villa", "Daily breakfast", "Nusa Penida day trip", "Airport transfers"],
    exclusions: ["International flights", "Indonesia visa-on-arrival fee", "Lunch & dinner"],
  },
  {
    slug: "pokhara-kathmandu",
    title: "Kathmandu & Pokhara",
    destinationSlug: "nepal",
    destinationName: "Nepal",
    region: "international",
    departureCity: "Delhi",
    nights: 4,
    days: 5,
    price: 19999,
    oldPrice: 23999,
    rating: 4.7,
    reviewCount: 88,
    seatsLeft: 10,
    categories: ["group", "trek"],
    badge: "Early Bird",
    image: "https://picsum.photos/seed/pokhara-hero/1200/800",
    gallery: [
      "https://picsum.photos/seed/pokhara-1/900/600",
      "https://picsum.photos/seed/kathmandu-1/900/600",
    ],
    startDates: ["2027-01-11", "2027-01-27", "2027-02-12"],
    overview:
      "Kathmandu's Durbar square and temples, followed by Pokhara's lakeside and a sunrise view of the Annapurna range from Sarangkot.",
    itinerary: [
      { day: 1, title: "Arrival Kathmandu", description: "Durbar Square, Pashupatinath." },
      { day: 2, title: "Kathmandu to Pokhara", description: "Scenic drive, lakeside check-in." },
      { day: 3, title: "Sarangkot sunrise", description: "Annapurna viewpoint, Davis Falls." },
      { day: 4, title: "Pokhara leisure", description: "Boating on Phewa lake, optional paragliding." },
      { day: 5, title: "Departure", description: "Fly back to Kathmandu and onward." },
    ],
    inclusions: ["4 nights stay", "Daily breakfast", "Private transport", "Trip captain"],
    exclusions: ["International flights", "Nepal visa fee", "Paragliding", "Lunch & dinner"],
  },
];

export function getPackageBySlug(slug: string) {
  return packages.find((p) => p.slug === slug);
}

export function getPackagesByDestination(destinationSlug: string) {
  return packages.filter((p) => p.destinationSlug === destinationSlug);
}

export function getBestSellers() {
  return packages.filter((p) => p.badge === "Best Seller");
}

export function getBudgetTrips(maxPrice = 25000) {
  return packages.filter((p) => p.price <= maxPrice);
}
