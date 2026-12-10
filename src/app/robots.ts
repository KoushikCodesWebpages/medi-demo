import type { MetadataRoute } from "next";
import { PRACTICE_INFO } from "@/data/practiceData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${PRACTICE_INFO.preferredWebsite}/sitemap.xml`,
  };
}
