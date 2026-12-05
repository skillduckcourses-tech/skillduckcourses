import type { MetadataRoute } from "next";

const siteUrl = "https://skillduckcourses.site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/", "/dashboard", "/checkout", "/profile", "/exam"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/", "/icon.png", "/favicon.ico", "/apple-icon.png", "/course/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
