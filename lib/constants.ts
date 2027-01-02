export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thetripi.com",
  name: "TheTripi",
  tagline: "Making travel goated",
  description: "TheTripi runs group trips from Delhi to Himachal Pradesh and Uttarakhand.",
  // PENDING-CLIENT: the client's real contact details. While a value is null, every link,
  // button and line that uses it stays hidden (no placeholder numbers on the live site).
  phone: null as string | null, // e.g. "+919812345678"
  phoneDisplay: null as string | null, // e.g. "+91 98123 45678"
  whatsapp: null as string | null, // digits only, e.g. "919812345678"
  email: null as string | null,
  address: null as string | null,
  instagram: null as string | null,
  facebook: null as string | null,
  youtube: null as string | null,
  mapEmbedSrc: null as string | null,
} as const;

export const NAV_GROUPS = [
  {
    label: "Explore Tours",
    navLabel: "Explore",
    href: "/packages",
    items: [
      { label: "All Packages", href: "/packages" },
      { label: "Domestic Tours", href: "/packages?region=india" },
      { label: "International Tours", href: "/packages?region=international" },
      { label: "Group Trips", href: "/upcoming-trips" },
      { label: "Weekend Getaways", href: "/packages?category=weekend" },
      { label: "Adventure & Trekking", href: "/packages?category=trek" },
    ],
  },
  {
    label: "Destinations",
    navLabel: "Destinations",
    href: "/destinations",
    items: [
      { label: "India", href: "/destinations#india" },
      { label: "International", href: "/destinations#international" },
      { label: "Destination Details", href: "/destinations" },
    ],
  },
  {
    label: "Travel Experiences",
    navLabel: "Experiences",
    href: "/packages",
    items: [
      { label: "Honeymoon Packages", href: "/packages?category=honeymoon" },
      { label: "Family Holidays", href: "/packages?category=family" },
      { label: "Corporate Travel", href: "/corporate-tours" },
      { label: "Religious Tours", href: "/packages?category=religious" },
      { label: "Customised Holidays", href: "/customize-trip" },
    ],
  },
  {
    label: "About TheTripi",
    navLabel: "About",
    href: "/about",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Why Choose Us", href: "/about#why-choose-us" },
      { label: "Our Team", href: "/about#team" },
      { label: "Testimonials", href: "/reviews" },
      { label: "Gallery", href: "/#gallery" },
    ],
  },
  {
    label: "Travel Services",
    navLabel: "Services",
    href: "/visa-assistance",
    items: [
      { label: "Flight Booking", href: "/flight-booking" },
      { label: "Hotel Booking", href: "/hotel-booking" },
      { label: "Visa Assistance", href: "/visa-assistance" },
      { label: "Travel Insurance", href: "/travel-insurance" },
    ],
  },
  {
    label: "Travel Journal",
    navLabel: "Journal",
    href: "/blogs",
    items: [
      { label: "Blog Listing", href: "/blogs" },
      { label: "Blog Details", href: "/blogs/spiti-valley-travel-guide" },
      { label: "Travel Guides", href: "/blogs" },
    ],
  },
] as const;

export const NAV_FLAT_LINKS = [
  { label: "Contact", href: "/contact" },
] as const;

/** Every client trip so far leaves from Delhi. */
export const DEPARTURE_CITIES = ["Delhi"] as const;

export const FOOTER_LINKS = {
  destinations: [
    { label: "Himachal Pradesh", href: "/destinations/himachal-pradesh" },
    { label: "Uttarakhand", href: "/destinations/uttarakhand" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Corporate Tours", href: "/corporate-tours" },
    { label: "Blogs", href: "/blogs" },
    { label: "Reviews", href: "/reviews" },
  ],
  services: [
    { label: "Flight Booking", href: "/flight-booking" },
    { label: "Hotel Booking", href: "/hotel-booking" },
    { label: "Visa Assistance", href: "/visa-assistance" },
    { label: "Travel Insurance", href: "/travel-insurance" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Payment Details", href: "/payment-details" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/policies/privacy" },
    { label: "Terms & Conditions", href: "/policies/terms" },
    { label: "Cancellation & Refund", href: "/policies/cancellation-refund" },
    { label: "Disclaimer", href: "/policies/disclaimer" },
  ],
} as const;

export const HERO_CHIPS = [
  { label: "Himachal Pradesh", href: "/destinations/himachal-pradesh" },
  { label: "Uttarakhand", href: "/destinations/uttarakhand" },
  { label: "Weekend trips", href: "/packages?category=weekend" },
  { label: "Upcoming trips", href: "/upcoming-trips" },
] as const;
