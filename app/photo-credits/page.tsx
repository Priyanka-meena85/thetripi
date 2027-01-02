import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/shared/page-banner";
import { ALL_PLACEHOLDER_PHOTOS } from "@/lib/placeholder-photos";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Credits for the Wikimedia Commons photos used on TheTripi.",
  alternates: { canonical: "/photo-credits" },
  robots: { index: false },
};

export default function PhotoCreditsPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Thank you"
        title="Photo credits"
        description="Some destination photos on this site are by these photographers, shared on Wikimedia Commons under open licences."
      />
      <ul className="mx-auto grid max-w-5xl gap-4 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:px-8">
        {ALL_PLACEHOLDER_PHOTOS.map((photo) => (
          <li key={photo.src} className="flex gap-4 rounded-2xl bg-white p-3 ring-1 ring-border">
            <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl">
              <Image src={photo.src} alt={photo.place} fill sizes="112px" className="object-cover" />
            </div>
            <div className="min-w-0 text-sm">
              <p className="font-semibold text-navy">{photo.place}</p>
              <p className="mt-1 text-muted-foreground">
                Photo by {photo.credit}, {photo.license}
              </p>
              <a
                href={photo.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-brand-blue-dark underline underline-offset-2"
              >
                View on Wikimedia Commons
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
