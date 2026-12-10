import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /_next/static/chunks and /_next/static/css must stay crawlable: blocking
      // them stops Googlebot fetching the assets it needs to render pages.
      // Font files under /_next/static/media/ are not pages, so keep them out
      // of the crawl budget. /og/ is dead (404) — crawling it only burns budget.
      disallow: ["/api/", "/admin", "/s/", "/og/", "/_next/static/media/"],
    },
    sitemap: "https://adwatak.cloud/sitemap.xml",
  };
}
