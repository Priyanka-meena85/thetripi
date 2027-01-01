import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogBySlug } from "@/lib/db/blogs";
import { formatDate } from "@/lib/utils";
import { sanitizeBlogHtml } from "@/lib/sanitize";
import { jsonLd } from "@/lib/json-ld";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return { title: "Blog | TheTripi" };
  return {
    title: `${blog.title} | TheTripi`,
    description: blog.excerpt,
    openGraph: { type: "article", title: blog.title, description: blog.excerpt, images: [blog.image] },
    twitter: { card: "summary_large_image", title: blog.title, description: blog.excerpt, images: [blog.image] },
  };
}

export default async function BlogDetailPage({
  params,
}: PageProps<"/blogs/[slug]">) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.image,
    datePublished: blog.date,
    author: { "@type": "Person", name: blog.author },
  };

  return (
    <article className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
      />
      <Link href="/blogs" className="text-sm font-medium text-brand-blue-dark hover:underline">
        ← All blogs
      </Link>
      <p className="mt-4 text-xs text-muted-foreground">
        {blog.category} · {formatDate(blog.date)} · {blog.readTime} · By {blog.author}
      </p>
      <h1 className="mt-1 font-heading text-3xl font-bold text-navy">{blog.title}</h1>
      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl">
        <Image src={blog.image} alt={blog.title} fill priority className="object-cover" />
      </div>
      <div
        className="prose prose-sm sm:prose-base mt-8 max-w-none text-foreground/80 prose-headings:font-heading prose-headings:text-navy prose-a:text-brand-blue-dark"
        dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(blog.content) }}
      />
    </article>
  );
}
