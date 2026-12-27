import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/about/raheem-khan.jpg`, `${SITE_URL}/hero/portrait.webp`, `${SITE_URL}/opengraph-image.jpg`],
    },
  ];
}
