import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const site = "https://baryonicai.com";
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site}/sitemap.xml`
  };
}
