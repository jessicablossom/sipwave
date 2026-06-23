/**
 * SipWave design tokens — single source of truth for the color palette.
 * All UI colors should derive from this scale (no stray sky/cyan/blue mixes).
 */

export const SIP_PALETTE = {
  50: "#f0f9ff",
  100: "#e0f2fe",
  200: "#bae6fd",
  300: "#7dd3fc",
  400: "#38bdf8",
  500: "#0ea5e9",
  600: "#0284c7",
  700: "#0369a1",
  800: "#075985",
  900: "#0c4a6e",
  950: "#0f3d5c",
} as const;

export type SipPaletteShade = keyof typeof SIP_PALETTE;

export const SIP_SEMANTIC = {
  background: "#e5f4fb",
  foreground: SIP_PALETTE[950],
  brand: SIP_PALETTE[500],
  brandLight: SIP_PALETTE[400],
  brandDark: SIP_PALETTE[600],
  surface: "rgba(255, 255, 255, 0.52)",
  surfaceStrong: "rgba(255, 255, 255, 0.65)",
  glassBorder: "rgba(255, 255, 255, 0.6)",
  themeMeta: SIP_PALETTE[200],
  warmGlow: "#fde68a",
  error: "#e11d48",
} as const;

export const SIP_RGBA = {
  brandGlow: "rgba(56, 189, 248, 0.55)",
  brandGlowSoft: "rgba(56, 189, 248, 0.45)",
  shadowBrand: "rgba(2, 132, 199, 0.28)",
  shadowBrandMd: "rgba(2, 132, 199, 0.32)",
  shadowBrandSm: "rgba(2, 132, 199, 0.35)",
  shadowButton: "rgba(14, 165, 233, 0.55)",
  shadowButtonHover: "rgba(14, 165, 233, 0.65)",
  trackTint: "rgba(186, 230, 253, 0.35)",
  warmGlow: "rgba(254, 240, 138, 0.35)",
  ambientLight: "rgba(186, 230, 253, 0.9)",
  ambientBottom: "rgba(103, 232, 249, 0.35)",
} as const;

export const RING_GRADIENT_STOPS = {
  water: [
    SIP_PALETTE[200],
    SIP_PALETTE[400],
    SIP_PALETTE[500],
    SIP_PALETTE[600],
  ] as const,
  goalComplete: [
    SIP_PALETTE[100],
    SIP_PALETTE[300],
    SIP_PALETTE[400],
    SIP_PALETTE[500],
  ] as const,
  overflow: [
    SIP_PALETTE[400],
    SIP_PALETTE[500],
    SIP_PALETTE[600],
    SIP_PALETTE[700],
  ] as const,
  track: [
    "rgba(255, 255, 255, 0.55)",
    SIP_RGBA.trackTint,
    "rgba(255, 255, 255, 0.45)",
  ] as const,
  overflowTrack: [
    "rgba(255, 255, 255, 0.2)",
    SIP_RGBA.trackTint,
  ] as const,
} as const;

export type RingGradientKey = keyof typeof RING_GRADIENT_STOPS;

/** CSS custom property names (defined in globals.css). */
export const SIP_CSS_VARS = {
  palette: (shade: SipPaletteShade) => `--sip-${shade}`,
  fg: "--sip-fg",
  bg: "--sip-bg",
  brand: "--sip-brand",
} as const;
