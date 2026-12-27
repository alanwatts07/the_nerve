import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://thenervehaverhill.com", lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: "https://thenervehaverhill.com/calendar", lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  ];
}
