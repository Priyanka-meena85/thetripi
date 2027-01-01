import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { blogs } from "@/lib/data/blogs";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Travel Guides & Blogs | TheTripi",
  description: "Destination guides, packing lists and trip-planning advice from the TheTripi team.",
};

export default function BlogsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Travel guides" title="Blogs" className="mb-10" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <Link
            key={blog.slug}
            href={`/blogs/${blog.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-foreground/10 transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image src={blog.image} alt={blog.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-4">
              <div className="flex flex-wrap gap-1.5">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-brand-blue/15 px-2 py-0.5 text-[11px] font-medium text-brand-blue-dark"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">{formatDate(blog.date)} · {blog.readTime}</p>
              <h2 className="font-heading text-base font-semibold text-navy leading-snug">{blog.title}</h2>
              <p className="line-clamp-2 text-sm text-muted-foreground">{blog.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
