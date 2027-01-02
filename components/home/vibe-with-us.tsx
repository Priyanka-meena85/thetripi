import { ReelsRow } from "@/components/home/reels-row";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SITE } from "@/lib/constants";
import { reels } from "@/lib/data/reels";

/** The client's Instagram reels. Until they arrive, the section says so instead of showing stand-in photos. */
export function VibeWithUs() {

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto mb-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="@thetripi on Instagram"
            title="Vibe with Us"
            description="Straight from the group chats: the bonfires, the summit selfies and the road songs."
            viewAllHref={SITE.instagram ?? undefined}
            viewAllLabel="Follow on Instagram"
          />
        </ScrollReveal>
      </div>
      {reels.length > 0 ? (
        <ReelsRow reels={reels} />
      ) : (
        <p className="mx-auto max-w-7xl px-4 text-sm text-muted-foreground sm:px-6 lg:px-8">Trip reels coming soon.</p>
      )}
    </section>
  );
}
