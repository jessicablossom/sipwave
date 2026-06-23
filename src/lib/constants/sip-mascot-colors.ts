import { SIP_PALETTE } from "./colors";

/** Warm pencil tones for the Sip drop mascot face. */
export const SIP_MASCOT_PENCIL = {
  ink: "#3f4850",
  inkSoft: "#6a747c",
  sclera: "#f7f4ec",
  eyeMid: SIP_PALETTE[700],
  eyeShadow: "#1e2a33",
  shine: "#f3ecd4",
  shineSoft: "#fffdf7",
  blush: "#f2a3b8",
} as const;

export type SipMascotPencilColor = keyof typeof SIP_MASCOT_PENCIL;
