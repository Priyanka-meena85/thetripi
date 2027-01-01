import { prisma } from "@/lib/db";
import type { Blog } from "@/lib/data/blogs";

function toBlog(row: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  image: string;
  date: string;
  readTime: string;
  tags: string;
  content: string;
}): Blog {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    author: row.author,
    image: row.image,
    date: row.date,
    readTime: row.readTime,
    tags: JSON.parse(row.tags),
    content: row.content,
  };
}

export async function getAllBlogs(): Promise<Blog[]> {
  const rows = await prisma.blog.findMany({ orderBy: { date: "desc" } });
  return rows.map(toBlog);
}

export async function getBlogBySlug(slug: string): Promise<Blog | undefined> {
  const row = await prisma.blog.findUnique({ where: { slug } });
  return row ? toBlog(row) : undefined;
}
