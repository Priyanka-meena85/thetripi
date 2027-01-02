import type { Metadata } from "next";

// page.tsx is a client component (multi-step form), so its metadata lives here.
export const metadata: Metadata = {
  title: "Customise Your Trip",
  description: "Tell us where, when and how you like to travel, and we'll plan a trip around you.",
  alternates: { canonical: "/customize-trip" },
};

export default function CustomizeTripLayout({ children }: { children: React.ReactNode }) {
  return children;
}
