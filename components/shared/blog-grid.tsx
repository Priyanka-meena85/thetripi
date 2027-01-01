"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { formatDate } from "@/lib/utils";
import type { Blog } from "@/lib/data/blogs";

export function BlogGrid({ blogs }: { blogs: Blog[] }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {blogs.map((blog, i) => (
        <motion.div
          key={blog.slug}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 0.45, delay: (i % 6) * 0.08, ease: "easeOut" }
          }
        >
          <Link
            href={`/blogs/${blog.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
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
              <p className="text-xs text-muted-foreground">
                {formatDate(blog.date)} · {blog.readTime}
              </p>
              <h2 className="font-heading text-base leading-snug font-semibold text-navy transition-colors group-hover:text-brand-orange">
                {blog.title}
              </h2>
              <p className="line-clamp-2 text-sm text-muted-foreground">{blog.excerpt}</p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
