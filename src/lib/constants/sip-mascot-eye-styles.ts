export const SIP_MASCOT_EYE_STYLE_OPTIONS = [
  { id: "01-round-dot", label: "01 · Round dot" },
  { id: "02-anime-spark", label: "02 · Anime spark" },
  { id: "03-vertical-oval", label: "03 · Vertical oval" },
  { id: "04-horizontal-pill", label: "04 · Horizontal pill" },
  { id: "05-big-expressive", label: "05 · Big expressive" },
  { id: "06-soft-ring", label: "06 · Soft ring" },
  { id: "07-narrow-slit", label: "07 · Narrow slit" },
  { id: "08-droopy-lid", label: "08 · Droopy lid" },
  { id: "09-bean-cartoon", label: "09 · Bean cartoon" },
  { id: "10-twin-spark", label: "10 · Twin spark" },
  { id: "11-wide-calm", label: "11 · Wide calm" },
  { id: "12-lash-stroke", label: "12 · Lash stroke" },
] as const;

export type SipMascotEyeStyleId =
  (typeof SIP_MASCOT_EYE_STYLE_OPTIONS)[number]["id"];

export const DEFAULT_SIP_MASCOT_EYE_STYLE: SipMascotEyeStyleId = "10-twin-spark";

/** Final mascot eye style (Sip). */
export const SIP_MASCOT_EYE_STYLE = DEFAULT_SIP_MASCOT_EYE_STYLE;

/** Dev picker disabled — mascot eye style is finalized. */
export const SIP_MASCOT_EYE_STYLE_DEV_PREVIEW = false;

export const SIP_MASCOT_EYE_LAYOUT = {
  leftCx: 44,
  rightCx: 76,
  cy: 78,
} as const;
