import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogs, getBlogBySlug } from "@/lib/data/blogs";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return { title: "Blog | TheTripi" };
  return { title: `${blog.title} | TheTripi`, description: blog.excerpt };
}

export default async function BlogDetailPage({
  params,
}: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  return (
    <article className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <Link href="/blogs" className="text-sm font-medium text-brand-blue-dark hover:underline">
        ← All blogs
      </Link>
      <p className="mt-4 text-xs text-muted-foreground">{formatDate(blog.date)} · {blog.readTime}</p>
      <h1 className="mt-1 font-heading text-3xl font-bold text-navy">{blog.title}</h1>
      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl">
        <Image src={blog.image} alt={blog.title} fill priority className="object-cover" />
      </div>
      <div className="mt-8 flex flex-col gap-4">
        {blog.content.map((paragraph, i) => (
          <p key={i} className="text-sm leading-relaxed text-foreground/80 sm:text-base">
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
