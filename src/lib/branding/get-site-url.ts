import { DEFAULT_SITE_URL } from "./constants";

function normalizeSiteUrl(value: string): URL {
  const trimmed = value.trim();

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return new URL(trimmed);
  }

  return new URL(`https://${trimmed}`);
}

export function getSiteUrl(
  env: NodeJS.ProcessEnv = process.env,
): URL {
  const configured =
    env.NEXT_PUBLIC_SITE_URL ??
    env.VERCEL_PROJECT_PRODUCTION_URL ??
    env.VERCEL_URL;

  if (configured) {
    return normalizeSiteUrl(configured);
  }

  return new URL(DEFAULT_SITE_URL);
}
