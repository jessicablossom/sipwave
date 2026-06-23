import { describe, expect, it } from "vitest";
import {
  SITE_FOOTER_AUTHOR,
  SITE_FOOTER_EXTRA_LINKS,
} from "@/lib/constants/site-footer";
import { getVisibleSiteFooterExtraLinks } from "./get-visible-extra-links";

describe("getVisibleSiteFooterExtraLinks", () => {
  it("keeps author links as absolute https URLs", () => {
    expect(SITE_FOOTER_AUTHOR.href).toMatch(/^https:\/\//);
    for (const link of SITE_FOOTER_EXTRA_LINKS) {
      expect(link.href).toMatch(/^https:\/\//);
    }
  });

  it("filters out links with empty href or label", () => {
    expect(
      getVisibleSiteFooterExtraLinks([
        { label: "Ok", href: "https://example.com" },
        { label: "", href: "https://example.com" },
        { label: "  ", href: "https://example.com" },
        { label: "Bad", href: "" },
        { label: "Bad2", href: "   " },
      ]),
    ).toEqual([{ label: "Ok", href: "https://example.com" }]);
  });
});
