import type { MetadataRoute } from "next";
import { SIP_PALETTE, SIP_SEMANTIC } from "@/lib/constants/colors";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SipWave — Water Tracker",
    short_name: "SipWave",
    description: "Track your daily water intake with a modern, fluid experience.",
    start_url: "/",
    display: "standalone",
    background_color: SIP_SEMANTIC.background,
    theme_color: SIP_PALETTE[200],
    orientation: "portrait",
    lang: "es",
    categories: ["health", "lifestyle"],
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
