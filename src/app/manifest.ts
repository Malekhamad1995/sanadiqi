import type { MetadataRoute } from "next";

import { SEO } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/ar",
    name: "صناديقي | Sanadiqi",
    short_name: "صناديقي",
    description: SEO.ar[""].description,
    lang: "ar",
    dir: "rtl",
    start_url: "/ar",
    scope: "/",
    display: "standalone",
    theme_color: "#176449",
    background_color: "#F6F0E7",
    categories: ["shopping"],
    icons: [
      { src: "/brand/app-icon-180.png", sizes: "180x180", type: "image/png" },
      { src: "/brand/app-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/app-icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/app-icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
