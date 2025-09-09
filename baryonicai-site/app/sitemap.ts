import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://baryonicai.com/", changeFrequency: "weekly", priority: 1 },
    { url: "https://baryonicai.com/services", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://baryonicai.com/research", changeFrequency: "monthly", priority: 0.6 },
    { url: "https://baryonicai.com/careers", changeFrequency: "monthly", priority: 0.4 },
    { url: "https://baryonicai.com/contact", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://baryonicai.com/privacy", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://baryonicai.com/terms", changeFrequency: "yearly", priority: 0.3 }
  ];
}
