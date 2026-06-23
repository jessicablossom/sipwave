"use client";

import Script from "next/script";

/**
 * Optional privacy-friendly analytics. Enable with env vars at deploy time:
 * - NEXT_PUBLIC_PLAUSIBLE_DOMAIN=sipwave.example.com
 * - NEXT_PUBLIC_VERCEL_ANALYTICS=1 (requires @vercel/analytics package)
 */
export function AppAnalytics() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  if (!plausibleDomain) {
    return null;
  }

  return (
    <Script
      defer
      data-domain={plausibleDomain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
