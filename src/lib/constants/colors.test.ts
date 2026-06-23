import { describe, expect, it } from "vitest";
import {
  RING_GRADIENT_STOPS,
  SIP_PALETTE,
  SIP_SEMANTIC,
} from "./colors";

const PALETTE_VALUES = new Set(Object.values(SIP_PALETTE));

describe("SIP_PALETTE", () => {
  it("defines a full shade scale from 50 to 950", () => {
    expect(Object.keys(SIP_PALETTE).sort()).toEqual(
      ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"].sort(),
    );
  });

  it("uses brand as the 500 shade", () => {
    expect(SIP_SEMANTIC.brand).toBe(SIP_PALETTE[500]);
  });
});

describe("RING_GRADIENT_STOPS", () => {
  it("builds progress rings only from palette shades", () => {
    for (const key of ["water", "goalComplete", "overflow"] as const) {
      for (const stop of RING_GRADIENT_STOPS[key]) {
        expect(PALETTE_VALUES.has(stop)).toBe(true);
      }
    }
  });

  it("uses deeper palette shades for overflow (not a separate blue)", () => {
    expect(RING_GRADIENT_STOPS.overflow).toEqual([
      SIP_PALETTE[400],
      SIP_PALETTE[500],
      SIP_PALETTE[600],
      SIP_PALETTE[700],
    ]);
  });
});
