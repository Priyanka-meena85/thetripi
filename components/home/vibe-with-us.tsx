import { ReelsRow } from "@/components/home/reels-row";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SITE } from "@/lib/constants";
import { getAllPackages } from "@/lib/db/packages";
import { reels, type Reel } from "@/lib/data/reels";

export async function VibeWithUs() {
  // Until the client's reels arrive, one in-trip photo per package stands in as a poster.
  // (Not the gallery table: "Real Trips, Real Moments" already shows those right below.)
  const items: Reel[] =
    reels.length > 0
      ? reels
      : (await getAllPackages())
          .map((p) => ({ p, photo: p.gallery[1] ?? p.gallery[0] ?? p.image }))
          .slice(0, 8)
          .map(({ p, photo }) => ({
            id: p.slug,
            poster: photo,
            instagramUrl: SITE.instagram,
            caption: p.title,
          }));
  if (items.length === 0) return null;

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto mb-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="@thetripi on Instagram"
            title="Vibe with Us"
            description="Straight from the group chats: the bonfires, the summit selfies and the road songs."
            viewAllHref={SITE.instagram}
            viewAllLabel="Follow on Instagram"
          />
        </ScrollReveal>
      </div>
      <ReelsRow reels={items} />
    </section>
  );
}
