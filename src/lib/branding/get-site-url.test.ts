import { describe, expect, it } from "vitest";
import { getSiteUrl } from "./get-site-url";

describe("getSiteUrl", () => {
  it("falls back to the production Vercel URL", () => {
    expect(getSiteUrl({}).toString()).toBe("https://sipwave.vercel.app/");
  });

  it("uses NEXT_PUBLIC_SITE_URL when provided with a protocol", () => {
    expect(
      getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://sipwave.example.com" }).toString(),
    ).toBe("https://sipwave.example.com/");
  });

  it("adds https when the env value has no protocol", () => {
    expect(
      getSiteUrl({ VERCEL_URL: "sipwave-git-main.vercel.app" }).toString(),
    ).toBe("https://sipwave-git-main.vercel.app/");
  });

  it("prefers NEXT_PUBLIC_SITE_URL over Vercel env vars", () => {
    expect(
      getSiteUrl({
        NEXT_PUBLIC_SITE_URL: "https://custom.domain",
        VERCEL_URL: "preview.vercel.app",
      }).toString(),
    ).toBe("https://custom.domain/");
  });
});
