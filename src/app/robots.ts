import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Served at /robots.txt. Tells search engines what they may crawl.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Staff area, APIs and personal pages have nothing for search results
      disallow: ["/admin", "/api", "/studio-signup", "/signin", "/signup", "/saved"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
