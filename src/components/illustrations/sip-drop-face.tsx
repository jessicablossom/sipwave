import type { ReactElement } from "react";
import { SIP_MASCOT_PENCIL } from "@/lib/constants/sip-mascot-colors";
import { SIP_MASCOT_EYE_STYLE } from "@/lib/constants/sip-mascot-eye-styles";
import type { MascotMood } from "@/lib/types/mascot";
import { SipMascotOpenEyes } from "@/components/illustrations/sip-drop-eyes/SipMascotOpenEyes";

interface SipDropFaceProps {
  mood: MascotMood;
}

const { ink, inkSoft, blush } = SIP_MASCOT_PENCIL;

function SmileMouth() {
  return (
    <path
      d="M 52 93 Q 60 98 68 93"
      stroke={ink}
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />
  );
}

function SoftCheeks() {
  return (
    <>
      <ellipse cx={38} cy={86} rx={4.5} ry={2.5} fill={blush} fillOpacity="0.4" />
      <ellipse cx={82} cy={86} rx={4.5} ry={2.5} fill={blush} fillOpacity="0.4" />
    </>
  );
}

function IdleFace() {
  return (
    <>
      <SipMascotOpenEyes styleId={SIP_MASCOT_EYE_STYLE} />
      <SmileMouth />
      <SoftCheeks />
    </>
  );
}

function HappyFace() {
  return (
    <>
      <path
        d="M 41.5 78.5 Q 46 74.5 50.5 78.5"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 69.5 78.5 Q 74 74.5 78.5 78.5"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 49 94.5 Q 60 101.5 71 94.5"
        stroke={ink}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <SoftCheeks />
    </>
  );
}

function SplashFace() {
  return (
    <>
      <SipMascotOpenEyes styleId={SIP_MASCOT_EYE_STYLE} scale={1.08} cy={77} />
      <ellipse cx={60} cy={95} rx={6.5} ry={4.2} fill={ink} fillOpacity="0.85" />
      <path
        d="M 18 40 L22 48 M102 36 L98 44 M14 68 L22 68 M106 64 L98 64"
        stroke={inkSoft}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.75"
      />
    </>
  );
}

function IrritatedFace() {
  return (
    <>
      <path
        d="M 40 74.5 L 48.5 78"
        stroke={ink}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 80 74.5 L 71.5 78"
        stroke={ink}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 43 81 L 49 81"
        stroke={ink}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M 71 81 L 77 81"
        stroke={ink}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M 52 96 Q 60 91 68 96"
        stroke={ink}
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 52 68 Q 46 63 42 67"
        stroke={inkSoft}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 68 68 Q 74 63 78 67"
        stroke={inkSoft}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

export function SipDropFace({ mood }: SipDropFaceProps) {
  const faces: Record<MascotMood, () => ReactElement> = {
    idle: IdleFace,
    happy: HappyFace,
    splash: SplashFace,
    irritated: IrritatedFace,
  };

  const Face = faces[mood];
  return <Face />;
}
