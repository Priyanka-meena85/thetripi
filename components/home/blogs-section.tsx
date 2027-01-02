import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { getAllBlogs } from "@/lib/db/blogs";
import { formatDate } from "@/lib/utils";

export async function BlogsSection() {
  const blogs = await getAllBlogs();
  // No guides yet: leave the section out of the home page rather than show an empty band.
  if (blogs.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Travel guides"
          title="From the Blog"
          viewAllHref="/blogs"
          className="mb-8"
        />
        <div className="grid gap-5 sm:grid-cols-3">
          {blogs.slice(0, 3).map((blog) => (
            <Link
              key={blog.slug}
              href={`/blogs/${blog.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-foreground/10 transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(min-width: 640px) 33vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex flex-wrap gap-1.5">
                  {blog.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-brand-blue/15 px-2 py-0.5 text-xs font-medium text-brand-blue-dark"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  {formatDate(blog.date)} · {blog.readTime}
                </p>
                <h3 className="font-heading text-base font-semibold text-navy leading-snug">
                  {blog.title}
                </h3>
                <p className="line-clamp-2 text-sm text-muted-foreground">{blog.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
