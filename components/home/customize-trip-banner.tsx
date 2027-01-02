import Link from "next/link";
import Image from "next/image";
import { MANALI_STILL } from "@/lib/media";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export function CustomizeTripBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <div className="grid items-center overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-foreground/10 lg:grid-cols-2">
          <div className="relative order-2 aspect-[4/3] w-full overflow-hidden lg:order-1 lg:aspect-auto lg:h-full">
            <Image
              src={MANALI_STILL}
              alt=""
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="order-1 flex flex-col gap-4 p-6 sm:p-10 lg:order-2">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-orange/10 px-3 py-1 text-xs font-semibold text-brand-orange">
              <Sparkles className="size-3.5" />
              Not on our calendar?
            </span>
            <h2 className="font-heading max-w-md text-2xl font-bold text-navy sm:text-3xl">
              Can&rsquo;t find your perfect trip? Let us design one from scratch.
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Tell us where, when and how many, and we&rsquo;ll plan a private trip around you.
              Your own dates, just your group.
            </p>
            <Link href="/customize-trip" className="mt-1">
              <Button size="lg" className="gap-2 bg-navy text-white hover:bg-navy-light">
                Plan My Trip <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
