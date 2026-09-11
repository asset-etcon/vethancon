import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.legalName,
    short_name: "VethanCon",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#081634",
    theme_color: "#081634",
    lang: "en",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}