import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { getAllPackages } from "@/lib/db/packages";
import { getAllBlogs } from "@/lib/db/blogs";
import { getAllDestinations } from "@/lib/db/destinations";

const STATIC_ROUTES = [
  "",
  "/packages",
  "/destinations",
  "/upcoming-trips",
  "/blogs",
  "/reviews",
  "/about",
  "/contact",
  "/faq",
  "/careers",
  "/corporate-tours",
  "/customize-trip",
  "/personal-trip",
  "/flight-booking",
  "/hotel-booking",
  "/visa-assistance",
  "/travel-insurance",
  "/policies/privacy",
  "/policies/terms",
  "/policies/cancellation-refund",
  "/policies/disclaimer",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [packages, blogs, destinations] = await Promise.all([
    getAllPackages(),
    getAllBlogs(),
    getAllDestinations(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.6,
  }));

  const packageEntries: MetadataRoute.Sitemap = packages.map((pkg) => ({
    url: `${SITE.url}/packages/${pkg.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const destinationEntries: MetadataRoute.Sitemap = destinations.map((d) => ({
    url: `${SITE.url}/destinations/${d.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${SITE.url}/blogs/${blog.slug}`,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticEntries, ...packageEntries, ...destinationEntries, ...blogEntries];
}
