export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  image: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string; // rich text HTML
};

function paragraphs(...lines: string[]) {
  return lines.map((line) => `<p>${line}</p>`).join("");
}

export const blogs: Blog[] = [
  {
    slug: "spiti-valley-travel-guide",
    title: "The Complete First-Timer's Guide to Spiti Valley",
    excerpt:
      "Best time to visit, how altitude sickness actually works, what to pack, and a realistic day-by-day route for your first Spiti trip.",
    category: "Destination Guide",
    author: "Admin",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Spiti_Valley_Mountains.jpg/1920px-Spiti_Valley_Mountains.jpg",
    date: "2026-11-02",
    readTime: "7 min read",
    tags: ["Destination guides", "Best time to visit", "Travel itineraries"],
    content: paragraphs(
      "Spiti Valley sits in the rain shadow of the Himalayas, which is why it looks more like Ladakh than the rest of Himachal Pradesh — barren mountains, turquoise rivers and monasteries perched on cliffs.",
      "The best window to visit is mid-June to early October, when the Kunzum and Rohtang passes are open. Outside this window, the only way in is via the longer Shimla-Kinnaur route.",
      "Acclimatize for at least one night below 3,000m before pushing higher — Kaza sits at over 3,600m and altitude sickness is common if you rush straight there.",
      "Pack layers: days can touch 20°C in the sun, nights regularly drop below freezing even in summer. A good sleeping bag liner is worth it if you're camping at Chandratal."
    ),
  },
  {
    slug: "bali-vs-thailand-honeymoon",
    title: "Bali or Thailand: Which Should You Pick for Your Honeymoon?",
    excerpt:
      "A practical comparison of cost, flight time, food, and what each destination is actually best at.",
    category: "Travel Tips",
    author: "Admin",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Railay%2C_Krabi%2C_Palms%2C_Thailand.jpg/1920px-Railay%2C_Krabi%2C_Palms%2C_Thailand.jpg",
    date: "2026-10-18",
    readTime: "6 min read",
    tags: ["Popular articles", "Destination guides"],
    content: paragraphs(
      "Both destinations are roughly the same flight time from most Indian cities and sit in a similar budget band, so the real decision usually comes down to vibe.",
      "Thailand is better if you want a mix of city energy (Bangkok) and islands in one trip, plus easier vegetarian food options.",
      "Bali is better if you want a quieter, more romantic pace — private villas, rice-terrace views, and fewer crowds outside Canggu and Seminyak.",
      "Both are visa-friendly for Indian passports, with Thailand offering visa-on-arrival and Indonesia offering a free 30-day visa-on-arrival as well."
    ),
  },
  {
    slug: "packing-list-himalayan-trek",
    title: "The Only Packing List You Need for a Himalayan Trek",
    excerpt:
      "What actually matters for a 5-7 day moderate trek, and the gear that's genuinely optional.",
    category: "Travel Tips",
    author: "Admin",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Lassen_backpackers.jpg/1920px-Lassen_backpackers.jpg",
    date: "2026-09-30",
    readTime: "5 min read",
    tags: ["Travel tips", "Budget travel"],
    content: paragraphs(
      "Footwear matters more than anything else on this list — broken-in trekking shoes with ankle support, not brand-new ones.",
      "Layering beats one heavy jacket: a base layer, a fleece, and a windproof/waterproof shell will cover almost any Himalayan weather.",
      "A headlamp, a reusable water bottle with a filter or purification tablets, and a basic first-aid kit round out the essentials.",
      "Skip the trekking poles if you've never used them before — test them on a shorter hike first so the first trek day isn't also your first day learning the technique."
    ),
  },
];

export function getBlogBySlug(slug: string) {
  return blogs.find((b) => b.slug === slug);
}
