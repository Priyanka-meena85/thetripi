export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://thetripi.com",
  name: "TheTripi",
  tagline: "Making travel goated",
  description:
    "TheTripi plans handpicked group trips, honeymoons and custom itineraries across India and abroad — real trip captains, transparent pricing, 24x7 support.",
  phone: "+91 98765 43210",
  phoneDisplay: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@thetripi.com",
  address: "4th Floor, Prestige Arcade, Indiranagar, Bengaluru, Karnataka 560038",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  youtube: "https://youtube.com",
  mapEmbedSrc:
    "https://maps.google.com/maps?q=Indiranagar%2C%20Bengaluru&t=&z=13&ie=UTF8&iwloc=&output=embed",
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

export const DEPARTURE_CITIES = [
  "Delhi",
  "Mumbai",
  "Bengaluru",
  "Kochi",
  "Guwahati",
  "Kolkata",
  "Hyderabad",
  "Ahmedabad",
] as const;

export const FOOTER_LINKS = {
  destinations: [
    { label: "Himachal Pradesh", href: "/destinations/himachal-pradesh" },
    { label: "Kerala", href: "/destinations/kerala" },
    { label: "Jammu & Kashmir", href: "/destinations/jammu-and-kashmir" },
    { label: "Thailand", href: "/destinations/thailand" },
    { label: "Vietnam", href: "/destinations/vietnam" },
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

export const TRUST_STATS = [
  { label: "rated by travellers", value: "4.9★" },
  { label: "travellers hosted", value: "10K+" },
  { label: "on Instagram", value: "268K" },
  { label: "destinations", value: "20" },
  { label: "support on trip", value: "24×7" },
  { label: "trips from", value: "₹7,999" },
] as const;

export const HERO_CHIPS = ["🔥 Nepal", "Vietnam", "Long weekends", "Upcoming trips"] as const;
