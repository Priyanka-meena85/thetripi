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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Pin_Valley_Spiti_Himachal_Jun18_D72_7092.jpg/1920px-Pin_Valley_Spiti_Himachal_Jun18_D72_7092.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Kerala_backwaters%2C_Canal%2C_Palm_trees%2C_India.jpg/1920px-Kerala_backwaters%2C_Canal%2C_Palm_trees%2C_India.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Baisaran_Valley_Kashmir24102023.jpg/1920px-Baisaran_Valley_Kashmir24102023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Nainital_Lake_07.jpg/1920px-Nainital_Lake_07.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Living_root_bridge%2C_Maghalaya%2C_India1.jpg/1920px-Living_root_bridge%2C_Maghalaya%2C_India1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Mandrem_Beach_and_Mandrem_River%2C_Mandrem%2C_Goa%2C_India_%28edit%29.jpg/1920px-Mandrem_Beach_and_Mandrem_River%2C_Mandrem%2C_Goa%2C_India_%28edit%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Bangkok_Temple_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Sapa_Charm_hotel_Vietnam_%2859769%29.jpg/1920px-Sapa_Charm_hotel_Vietnam_%2859769%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
    image: "https://upload.wikimedia.org/wikipedia/commons/8/86/Legong_Dance%2C_Ubud%2C_Bali_02.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Gombak_Selangor_Batu-Caves-01.jpg/1920px-Gombak_Selangor_Batu-Caves-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Gardens_by_the_Bay%2C_Singapore.png/1920px-Gardens_by_the_Bay%2C_Singapore.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Phewa_Lake_of_Pokhara_city.jpg/1920px-Phewa_Lake_of_Pokhara_city.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
