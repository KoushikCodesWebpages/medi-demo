import type { MetadataRoute } from "next";
import { PRACTICE_INFO } from "@/data/practiceData";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PRACTICE_INFO.formalName} — ${PRACTICE_INFO.specialtyTitle}`,
    short_name: PRACTICE_INFO.formalName,
    description:
      "Dr Hari Adoni (MBBS, FRACP) — Specialist Respiratory and Sleep Physician practicing with Western Respiratory & Sleep across Perth, WA.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF9F6",
    theme_color: "#326853",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
