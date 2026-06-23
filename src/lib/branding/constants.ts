export const DEFAULT_SITE_URL = "https://sipwave.vercel.app";

export const SITE_NAME = "SipWave";

export const SITE_TITLE = "SipWave — Water Tracker";

export const SITE_DESCRIPTION =
  "Track your daily water intake with a modern, fluid experience.";

export const SITE_DESCRIPTION_ES =
  "Registrá tu consumo diario de agua con una experiencia moderna y fluida.";

export const OG_IMAGE_WIDTH = 1200;

export const OG_IMAGE_HEIGHT = 630;

export const OG_IMAGE_ALT = "SipWave — daily water tracker app";

export const ICON_SIZE = 512;

export const ICON_SIZE_192 = 192;

export const APPLE_ICON_SIZE = 180;

export const MANIFEST_PATH = "/manifest.webmanifest";

export const PWA_SCOPE = "/";

export const PWA_START_URL = "/";

export const PWA_DISPLAY = "standalone" as const;

export const PWA_ORIENTATION = "portrait" as const;

export const PWA_CATEGORIES = ["health", "lifestyle", "utilities"] as const;

export const PWA_SHORTCUT_LOG_WATER = {
  name: "Log water",
  short_name: "Log",
  description: "Open SipWave to track hydration",
  url: PWA_START_URL,
} as const;
