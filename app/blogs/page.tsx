import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { BlogGrid } from "@/components/shared/blog-grid";
import { getAllBlogs } from "@/lib/db/blogs";
import { ComingSoon } from "@/components/shared/coming-soon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Travel Guides & Blogs",
  description: "Destination guides, packing lists and trip-planning advice from the TheTripi team.",
};

export default async function BlogsPage() {
  const blogs = await getAllBlogs();
  const [featured, ...rest] = blogs;

  return (
    <div>
      <PageBanner
        eyebrow="Travel guides"
        title="Blogs & Inspiration"
        description="Trip guides and travel tips from TheTripi team."
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {featured && (
          <Link
            href={`/blogs/${featured.slug}`}
            className="group mb-10 flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-xl sm:flex-row"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-auto sm:w-1/2">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center gap-3 p-6 sm:p-8">
              <span className="w-fit rounded-full bg-brand-orange/15 px-3 py-1 text-xs font-semibold text-brand-orange">
                Featured
              </span>
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">{featured.title}</h2>
              <p className="text-sm text-muted-foreground sm:text-base">{featured.excerpt}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-brand-orange">
                Read the guide <ArrowRight className="size-4" />
              </span>
            </div>
          </Link>
        )}

        {featured ? (
          <BlogGrid blogs={rest} />
        ) : (
          <ComingSoon title="Travel guides coming soon" description="Trip guides and travel tips from our team will appear here." />
        )}
      </div>
    </div>
  );
}
