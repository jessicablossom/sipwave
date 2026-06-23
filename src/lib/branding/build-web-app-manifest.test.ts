import { describe, expect, it } from "vitest";
import { buildWebAppManifest } from "./build-web-app-manifest";
import {
  ICON_SIZE,
  ICON_SIZE_192,
  MANIFEST_PATH,
  SITE_NAME,
  SITE_TITLE,
} from "./constants";

describe("buildWebAppManifest", () => {
  it("returns a complete installable PWA manifest", () => {
    const manifest = buildWebAppManifest({
      NEXT_PUBLIC_SITE_URL: "https://sipwave.vercel.app",
    });

    expect(manifest.name).toBe(SITE_TITLE);
    expect(manifest.short_name).toBe(SITE_NAME);
    expect(manifest.display).toBe("standalone");
    expect(manifest.start_url).toBe("/");
    expect(manifest.scope).toBe("/");
    expect(manifest.id).toBe("https://sipwave.vercel.app/");
    expect(manifest.prefer_related_applications).toBe(false);
  });

  it("includes standard and maskable icons", () => {
    const manifest = buildWebAppManifest({});

    expect(manifest.icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          src: "/icon-192",
          sizes: `${ICON_SIZE_192}x${ICON_SIZE_192}`,
          purpose: "any",
        }),
        expect.objectContaining({
          src: "/icon",
          sizes: `${ICON_SIZE}x${ICON_SIZE}`,
          purpose: "any",
        }),
        expect.objectContaining({
          src: "/icon-maskable",
          sizes: `${ICON_SIZE}x${ICON_SIZE}`,
          purpose: "maskable",
        }),
      ]),
    );
  });

  it("exposes a shortcut to open the tracker", () => {
    const manifest = buildWebAppManifest({});

    expect(manifest.shortcuts).toHaveLength(1);
    expect(manifest.shortcuts?.[0]?.url).toBe("/");
  });

  it("exports the manifest route path", () => {
    expect(MANIFEST_PATH).toBe("/manifest.webmanifest");
  });
});
