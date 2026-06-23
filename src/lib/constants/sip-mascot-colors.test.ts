import { describe, expect, it } from "vitest";
import { SIP_MASCOT_PENCIL } from "./sip-mascot-colors";
import { SIP_PALETTE } from "./colors";

describe("SIP_MASCOT_PENCIL", () => {
  it("uses warm shine tones instead of pure white", () => {
    expect(SIP_MASCOT_PENCIL.shine).toMatch(/^#[0-9a-f]{6}$/i);
    expect(SIP_MASCOT_PENCIL.shine).not.toBe("#ffffff");
    expect(SIP_MASCOT_PENCIL.shineSoft).not.toBe("#ffffff");
  });

  it("uses a soft rose blush tone", () => {
    expect(SIP_MASCOT_PENCIL.blush).toMatch(/^#[0-9a-f]{6}$/i);
    expect(SIP_MASCOT_PENCIL.blush).toBe("#f2a3b8");
  });

  it("derives eye depth from the brand palette", () => {
    expect(SIP_MASCOT_PENCIL.eyeMid).toBe(SIP_PALETTE[700]);
  });
});
