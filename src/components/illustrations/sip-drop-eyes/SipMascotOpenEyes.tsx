import type { ReactElement } from "react";
import { SIP_MASCOT_PENCIL } from "@/lib/constants/sip-mascot-colors";
import {
  SIP_MASCOT_EYE_LAYOUT,
  type SipMascotEyeStyleId,
} from "@/lib/constants/sip-mascot-eye-styles";

const { ink, inkSoft, sclera, eyeMid, eyeShadow, shine, shineSoft } =
  SIP_MASCOT_PENCIL;

interface EyeProps {
  cx: number;
  cy: number;
  scale?: number;
}

/** Light from the upper-left — same on both eyes so the gaze stays forward. */
function MainGlint({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <ellipse
      cx={cx - 1.1 * scale}
      cy={cy - 1.4 * scale}
      rx={1.15 * scale}
      ry={1.45 * scale}
      fill={shine}
      fillOpacity="0.92"
    />
  );
}

function SecondaryGlint({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <circle
      cx={cx - 0.35 * scale}
      cy={cy + 0.55 * scale}
      r={0.42 * scale}
      fill={shineSoft}
      fillOpacity="0.65"
    />
  );
}

function RoundDotEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={3.6 * scale} fill={ink} />
      <MainGlint cx={cx} cy={cy} scale={scale} />
    </g>
  );
}

function AnimeSparkEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy}
        rx={5 * scale}
        ry={5.5 * scale}
        fill={sclera}
        stroke={inkSoft}
        strokeWidth="0.55"
        strokeOpacity="0.45"
      />
      <ellipse
        cx={cx}
        cy={cy + 0.35 * scale}
        rx={3 * scale}
        ry={3.2 * scale}
        fill={eyeMid}
        fillOpacity="0.72"
      />
      <circle cx={cx} cy={cy + 0.45 * scale} r={2 * scale} fill={ink} />
      <MainGlint cx={cx} cy={cy + 0.2 * scale} scale={scale} />
      <SecondaryGlint cx={cx} cy={cy + 0.2 * scale} scale={scale} />
    </g>
  );
}

function VerticalOvalEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy + 0.2 * scale}
        rx={2.8 * scale}
        ry={2 * scale}
        fill={eyeShadow}
        fillOpacity="0.35"
      />
      <ellipse cx={cx} cy={cy} rx={3.1 * scale} ry={4.6 * scale} fill={ink} />
      <ellipse
        cx={cx}
        cy={cy - 0.6 * scale}
        rx={2 * scale}
        ry={2.1 * scale}
        fill={eyeMid}
        fillOpacity="0.42"
      />
      <MainGlint cx={cx} cy={cy} scale={scale * 0.9} />
    </g>
  );
}

function HorizontalPillEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={4.3 * scale} ry={3 * scale} fill={ink} />
      <ellipse
        cx={cx}
        cy={cy - 0.5 * scale}
        rx={2.8 * scale}
        ry={1.5 * scale}
        fill={eyeMid}
        fillOpacity="0.38"
      />
      <MainGlint cx={cx} cy={cy - 0.15 * scale} scale={scale * 0.85} />
    </g>
  );
}

function BigExpressiveEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy}
        rx={5.8 * scale}
        ry={6.2 * scale}
        fill={sclera}
        stroke={inkSoft}
        strokeWidth="0.65"
        strokeOpacity="0.4"
      />
      <ellipse
        cx={cx}
        cy={cy + 0.5 * scale}
        rx={3.8 * scale}
        ry={4 * scale}
        fill={eyeMid}
        fillOpacity="0.78"
      />
      <ellipse
        cx={cx}
        cy={cy + 0.65 * scale}
        rx={2.5 * scale}
        ry={2.7 * scale}
        fill={ink}
      />
      <ellipse
        cx={cx - 1.5 * scale}
        cy={cy - 1.8 * scale}
        rx={1.55 * scale}
        ry={2 * scale}
        fill={shine}
        fillOpacity="0.94"
      />
      <SecondaryGlint cx={cx} cy={cy + 0.4 * scale} scale={scale} />
    </g>
  );
}

function SoftRingEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={4.2 * scale} fill={eyeMid} fillOpacity="0.28" />
      <circle cx={cx} cy={cy} r={3.4 * scale} fill={ink} />
      <circle
        cx={cx}
        cy={cy}
        r={2.2 * scale}
        fill="none"
        stroke={eyeMid}
        strokeWidth="1.1"
        strokeOpacity="0.55"
      />
      <MainGlint cx={cx} cy={cy} scale={scale * 0.75} />
    </g>
  );
}

function NarrowSlitEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy}
        rx={4.8 * scale}
        ry={2.2 * scale}
        fill={ink}
      />
      <ellipse
        cx={cx - 0.8 * scale}
        cy={cy - 0.55 * scale}
        rx={1.8 * scale}
        ry={0.75 * scale}
        fill={eyeMid}
        fillOpacity="0.55"
      />
      <ellipse
        cx={cx - 1.2 * scale}
        cy={cy - 0.45 * scale}
        rx={0.75 * scale}
        ry={0.55 * scale}
        fill={shine}
        fillOpacity="0.88"
      />
      <path
        d={`M ${cx - 4.5 * scale} ${cy - 1.1 * scale} Q ${cx} ${cy - 2.2 * scale} ${cx + 4.5 * scale} ${cy - 1.1 * scale}`}
        stroke={inkSoft}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />
    </g>
  );
}

function DroopyLidEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy + 0.4 * scale}
        rx={4.2 * scale}
        ry={3.6 * scale}
        fill={sclera}
        stroke={inkSoft}
        strokeWidth="0.5"
        strokeOpacity="0.4"
      />
      <circle cx={cx} cy={cy + 0.8 * scale} r={2.2 * scale} fill={ink} />
      <MainGlint cx={cx} cy={cy + 0.55 * scale} scale={scale * 0.7} />
      <path
        d={`M ${cx - 4.6 * scale} ${cy - 0.2 * scale} Q ${cx} ${cy + 1.8 * scale} ${cx + 4.6 * scale} ${cy - 0.2 * scale}`}
        stroke={ink}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

function BeanCartoonEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <path
        d={`M ${cx - 3.2 * scale} ${cy + 0.5 * scale}
            Q ${cx - 3.8 * scale} ${cy - 3.5 * scale} ${cx} ${cy - 3.8 * scale}
            Q ${cx + 3.8 * scale} ${cy - 3.5 * scale} ${cx + 3.2 * scale} ${cy + 0.5 * scale}
            Q ${cx} ${cy + 2.8 * scale} ${cx - 3.2 * scale} ${cy + 0.5 * scale} Z`}
        fill={ink}
      />
      <circle cx={cx - 0.6 * scale} cy={cy - 0.2 * scale} r={1.35 * scale} fill={eyeMid} />
      <circle cx={cx - 0.4 * scale} cy={cy} r={0.55 * scale} fill={shineSoft} fillOpacity="0.9" />
      <path
        d={`M ${cx - 1.8 * scale} ${cy - 2.2 * scale} Q ${cx - 0.2 * scale} ${cy - 2.8 * scale} ${cx + 0.6 * scale} ${cy - 2.4 * scale}`}
        stroke={shine}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
    </g>
  );
}

function TwinSparkEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={4 * scale} fill={ink} />
      <ellipse
        cx={cx - 1.3 * scale}
        cy={cy - 1.5 * scale}
        rx={1.1 * scale}
        ry={1.35 * scale}
        fill={shine}
        fillOpacity="0.95"
      />
      <circle
        cx={cx + 0.9 * scale}
        cy={cy + 0.7 * scale}
        r={0.55 * scale}
        fill={shineSoft}
        fillOpacity="0.8"
      />
    </g>
  );
}

function WideCalmEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy}
        rx={5.4 * scale}
        ry={4.8 * scale}
        fill={sclera}
        stroke={inkSoft}
        strokeWidth="0.55"
        strokeOpacity="0.42"
      />
      <ellipse
        cx={cx}
        cy={cy + 1.1 * scale}
        rx={2.4 * scale}
        ry={2.6 * scale}
        fill={eyeMid}
        fillOpacity="0.82"
      />
      <circle cx={cx} cy={cy + 1.25 * scale} r={1.55 * scale} fill={ink} />
      <MainGlint cx={cx} cy={cy + 0.85 * scale} scale={scale * 0.8} />
    </g>
  );
}

function LashStrokeEye({ cx, cy, scale = 1 }: EyeProps) {
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy + 0.3 * scale}
        rx={4 * scale}
        ry={4.5 * scale}
        fill={sclera}
      />
      <ellipse
        cx={cx}
        cy={cy + 0.55 * scale}
        rx={2.6 * scale}
        ry={2.9 * scale}
        fill={ink}
      />
      <MainGlint cx={cx} cy={cy + 0.35 * scale} scale={scale * 0.72} />
      <path
        d={`M ${cx - 4.5 * scale} ${cy - 0.8 * scale} Q ${cx - 1.5 * scale} ${cy - 3.2 * scale} ${cx + 1 * scale} ${cy - 2.4 * scale}`}
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M ${cx + 1 * scale} ${cy - 2.4 * scale} Q ${cx + 3.5 * scale} ${cy - 2.8 * scale} ${cx + 4.8 * scale} ${cy - 1.2 * scale}`}
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

const EYE_RENDERERS: Record<
  SipMascotEyeStyleId,
  (props: EyeProps) => ReactElement
> = {
  "01-round-dot": RoundDotEye,
  "02-anime-spark": AnimeSparkEye,
  "03-vertical-oval": VerticalOvalEye,
  "04-horizontal-pill": HorizontalPillEye,
  "05-big-expressive": BigExpressiveEye,
  "06-soft-ring": SoftRingEye,
  "07-narrow-slit": NarrowSlitEye,
  "08-droopy-lid": DroopyLidEye,
  "09-bean-cartoon": BeanCartoonEye,
  "10-twin-spark": TwinSparkEye,
  "11-wide-calm": WideCalmEye,
  "12-lash-stroke": LashStrokeEye,
};

interface SipMascotOpenEyesProps {
  styleId: SipMascotEyeStyleId;
  scale?: number;
  leftCx?: number;
  rightCx?: number;
  cy?: number;
}

export function SipMascotOpenEyes({
  styleId,
  scale = 1,
  leftCx = SIP_MASCOT_EYE_LAYOUT.leftCx,
  rightCx = SIP_MASCOT_EYE_LAYOUT.rightCx,
  cy = SIP_MASCOT_EYE_LAYOUT.cy,
}: SipMascotOpenEyesProps) {
  const RenderEye = EYE_RENDERERS[styleId];

  return (
    <>
      <RenderEye cx={leftCx} cy={cy} scale={scale} />
      <RenderEye cx={rightCx} cy={cy} scale={scale} />
    </>
  );
}
