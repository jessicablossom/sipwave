import type { MetadataRoute } from "next";
import { SIP_PALETTE, SIP_SEMANTIC } from "@/lib/constants/colors";
import {
  APPLE_ICON_SIZE,
  ICON_SIZE,
  ICON_SIZE_192,
  MANIFEST_PATH,
  PWA_CATEGORIES,
  PWA_DISPLAY,
  PWA_ORIENTATION,
  PWA_SCOPE,
  PWA_SHORTCUT_LOG_WATER,
  PWA_START_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
} from "./constants";
import { getSiteUrl } from "./get-site-url";

export function buildWebAppManifest(
  env: NodeJS.ProcessEnv = process.env,
): MetadataRoute.Manifest {
  const siteUrl = getSiteUrl(env);

  return {
    id: `${siteUrl.origin}${PWA_START_URL}`,
    scope: PWA_SCOPE,
    name: SITE_TITLE,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: PWA_START_URL,
    display: PWA_DISPLAY,
    background_color: SIP_SEMANTIC.background,
    theme_color: SIP_PALETTE[200],
    orientation: PWA_ORIENTATION,
    lang: "es",
    dir: "ltr",
    categories: [...PWA_CATEGORIES],
    prefer_related_applications: false,
    icons: [
      {
        src: "/icon-192",
        sizes: `${ICON_SIZE_192}x${ICON_SIZE_192}`,
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon",
        sizes: `${ICON_SIZE}x${ICON_SIZE}`,
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: `${APPLE_ICON_SIZE}x${APPLE_ICON_SIZE}`,
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable",
        sizes: `${ICON_SIZE}x${ICON_SIZE}`,
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: PWA_SHORTCUT_LOG_WATER.name,
        short_name: PWA_SHORTCUT_LOG_WATER.short_name,
        description: PWA_SHORTCUT_LOG_WATER.description,
        url: PWA_SHORTCUT_LOG_WATER.url,
        icons: [
          {
            src: "/icon-192",
            sizes: `${ICON_SIZE_192}x${ICON_SIZE_192}`,
            type: "image/png",
          },
        ],
      },
    ],
  };
}
