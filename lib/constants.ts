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

/**
 * Main menu, as the client asked for it (2 Jan 2027). `match` lists the path prefixes
 * that light the item up, so a trip page still shows "Group" as the current section.
 */
export const NAV_LINKS = [
  { label: "Group", href: "/packages?category=group", match: ["/packages", "/upcoming-trips", "/destinations"] },
  { label: "Personal", href: "/personal-trip", match: ["/personal-trip"] },
  { label: "Customised", href: "/customize-trip", match: ["/customize-trip"] },
  { label: "Blogs", href: "/blogs", match: ["/blogs"] },
  { label: "About Us", href: "/about", match: ["/about"] },
] as const;

export function isNavActive(pathname: string, match: readonly string[]) {
  return match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}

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
