export type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  destination: string;
  tripDate: string;
  verified: boolean;
  isVideo?: boolean;
  avatarSeed: string;
};

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Ananya Rao",
    rating: 5,
    text: "The Spiti trip was flawlessly planned — our trip captain handled every permit and the homestays were gorgeous. Best group trip I've done.",
    destination: "Spiti Valley",
    tripDate: "October 2026",
    verified: true,
    avatarSeed: "ananya",
  },
  {
    id: "r2",
    name: "Karthik Menon",
    rating: 5,
    text: "Went for the Kerala backwaters package with my parents. Pace was relaxed, houseboat was clean, and the driver was punctual throughout.",
    destination: "Kerala",
    tripDate: "September 2026",
    verified: true,
    avatarSeed: "karthik",
  },
  {
    id: "r3",
    name: "Priya & Arjun",
    rating: 5,
    text: "Our Bali honeymoon was everything we wanted — private villa, sunset at Uluwatu, and zero planning stress on our end.",
    destination: "Bali",
    tripDate: "August 2026",
    verified: true,
    isVideo: true,
    avatarSeed: "priya-arjun",
  },
  {
    id: "r4",
    name: "Rohit Sharma",
    rating: 4,
    text: "Goa weekend trip was great value for the price. Would've liked a bit more free time on day 2, but overall smooth.",
    destination: "Goa",
    tripDate: "November 2026",
    verified: true,
    avatarSeed: "rohit",
  },
  {
    id: "r5",
    name: "Neha Gupta",
    rating: 5,
    text: "Vietnam itinerary was paced perfectly — Halong Bay cruise was the highlight. Visa assistance saved us so much time.",
    destination: "Vietnam",
    tripDate: "July 2026",
    verified: true,
    isVideo: true,
    avatarSeed: "neha",
  },
  {
    id: "r6",
    name: "Siddharth Iyer",
    rating: 5,
    text: "Did the Rishikesh rafting weekend solo and met a great group. Camp and food were better than expected for the price.",
    destination: "Rishikesh",
    tripDate: "December 2026",
    verified: true,
    avatarSeed: "siddharth",
  },
];

export const aggregateRating = {
  average: 4.9,
  count: 1860,
  source: "Google",
};
