import type { Metadata } from "next";

// page.tsx is a client component (multi-step form), so its metadata lives here.
export const metadata: Metadata = {
  title: "Customise Your Trip",
  description: "Tell us where, when and how you like to travel. We'll build a private itinerary and quote it within a day.",
};

export default function CustomizeTripLayout({ children }: { children: React.ReactNode }) {
  return children;
}
