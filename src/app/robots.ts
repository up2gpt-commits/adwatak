import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /_next/ must stay crawlable: blocking it stops Googlebot fetching the
      // JS/CSS chunks it needs to render pages. /og/ is dead (404) — crawling
      // those URLs only burns crawl budget.
      disallow: ["/api/", "/admin", "/s/", "/og/"],
    },
    sitemap: "https://adwatak.cloud/sitemap.xml",
  };
}
