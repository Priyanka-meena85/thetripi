import type { Metadata } from "next";
import { TripRequestForm } from "@/components/customize/trip-request-form";

export const metadata: Metadata = {
  title: "Plan a Personal Trip",
  description: "A private trip for couples, families and friends, on your own dates. Tell us where and when.",
  alternates: { canonical: "/personal-trip" },
};

export default function PersonalTripPage() {
  return <TripRequestForm kind="personal" />;
}
