import Link from "next/link";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export function CustomizeTripBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-center sm:px-12">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Kali_Gandaki_Valley%2C_Infinity%2C_Nepal%2C_Himalaya.jpg/1920px-Kali_Gandaki_Valley%2C_Infinity%2C_Nepal%2C_Himalaya.jpg"
              alt=""
              fill
              className="object-cover"
            />
          </div>
          <div className="relative flex flex-col items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-blue">
              <Sparkles className="size-3.5" />
              Not on our calendar?
            </span>
            <h2 className="font-heading max-w-xl text-2xl font-bold text-white sm:text-3xl">
              Can&rsquo;t find your perfect trip? Let us create one for you.
            </h2>
            <p className="max-w-lg text-sm text-white/70">
              Tell us where, when and how many — we&rsquo;ll build a private itinerary and quote it within a day.
            </p>
            <Link href="/customize-trip">
              <Button size="lg" className="mt-2 bg-brand-orange text-white hover:bg-brand-orange-dark">
                Plan My Trip
              </Button>
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
