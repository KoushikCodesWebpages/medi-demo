import type { MetadataRoute } from "next";
import { PRACTICE_INFO } from "@/data/practiceData";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: PRACTICE_INFO.preferredWebsite,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
