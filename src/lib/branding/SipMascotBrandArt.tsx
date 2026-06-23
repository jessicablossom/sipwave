import { SIP_PALETTE, SIP_RGBA, SIP_SEMANTIC } from "@/lib/constants/colors";
import { SIP_MASCOT_PENCIL } from "@/lib/constants/sip-mascot-colors";
import {
  SITE_DESCRIPTION,
  SITE_DESCRIPTION_ES,
  SITE_NAME,
} from "./constants";
import type { SipBrandArtVariant } from "./types";

interface SipMascotBrandArtProps {
  variant: SipBrandArtVariant;
  width: number;
  height: number;
}

interface SipMascotSvgProps {
  size: number;
  gradientId: string;
}

function SipMascotSvg({ size, gradientId }: SipMascotSvgProps) {
  const { ink, blush, shine, shineSoft } = SIP_MASCOT_PENCIL;

  return (
    <svg
      width={size}
      height={size * 1.12}
      viewBox="0 0 120 134"
      fill="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="30" y1="8" x2="92" y2="118">
          <stop offset="0%" stopColor={SIP_PALETTE[200]} />
          <stop offset="45%" stopColor={SIP_PALETTE[400]} />
          <stop offset="100%" stopColor={SIP_PALETTE[600]} />
        </linearGradient>
      </defs>

      <ellipse
        cx="60"
        cy="122"
        rx="32"
        ry="7"
        fill={SIP_PALETTE[600]}
        fillOpacity="0.12"
      />

      <path
        d="M60 10c0 0-36 42-36 72a36 36 0 0 0 72 0c0-30-36-72-36-72Z"
        fill={`url(#${gradientId})`}
      />

      <ellipse cx="44" cy="52" rx="10" ry="16" fill="white" fillOpacity="0.38" />
      <ellipse cx="48" cy="48" rx="4" ry="6" fill="white" fillOpacity="0.55" />

      <circle cx="44" cy="78" r="4" fill={ink} />
      <ellipse
        cx="42.7"
        cy="76.5"
        rx="1.1"
        ry="1.35"
        fill={shine}
        fillOpacity="0.95"
      />
      <circle cx="44.9" cy="78.7" r="0.55" fill={shineSoft} fillOpacity="0.8" />

      <circle cx="76" cy="78" r="4" fill={ink} />
      <ellipse
        cx="74.7"
        cy="76.5"
        rx="1.1"
        ry="1.35"
        fill={shine}
        fillOpacity="0.95"
      />
      <circle cx="76.9" cy="78.7" r="0.55" fill={shineSoft} fillOpacity="0.8" />

      <path
        d="M 52 93 Q 60 98 68 93"
        stroke={ink}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      <ellipse cx="38" cy="86" rx="4.5" ry="2.5" fill={blush} fillOpacity="0.4" />
      <ellipse cx="82" cy="86" rx="4.5" ry="2.5" fill={blush} fillOpacity="0.4" />
    </svg>
  );
}

function IconBrandArt({
  width,
  height,
  maskable = false,
}: {
  width: number;
  height: number;
  maskable?: boolean;
}) {
  const mascotSize = Math.round(
    Math.min(width, height) * (maskable ? 0.38 : 0.52),
  );
  const radius = maskable ? 0 : Math.round(Math.min(width, height) * 0.22);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(145deg, ${SIP_PALETTE[200]} 0%, ${SIP_PALETTE[400]} 45%, ${SIP_PALETTE[500]} 100%)`,
        borderRadius: radius,
      }}
    >
      <SipMascotSvg
        size={mascotSize}
        gradientId={maskable ? "sip-brand-maskable-gradient" : "sip-brand-icon-gradient"}
      />
    </div>
  );
}

function ShareBrandArt({ width, height }: { width: number; height: number }) {
  const mascotSize = Math.round(height * 0.62);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "56px 72px",
        background: `linear-gradient(135deg, ${SIP_SEMANTIC.background} 0%, ${SIP_PALETTE[100]} 38%, ${SIP_PALETTE[300]} 100%)`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: mascotSize + 80,
          height: mascotSize + 40,
          borderRadius: 48,
          background: "rgba(255, 255, 255, 0.42)",
          border: "2px solid rgba(255, 255, 255, 0.72)",
          boxShadow: `0 28px 64px ${SIP_RGBA.shadowBrandMd}`,
        }}
      >
        <SipMascotSvg size={mascotSize} gradientId="sip-brand-share-gradient" />
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flex: 1,
          marginLeft: 56,
          maxWidth: width * 0.46,
        }}
      >
        <div
          style={{
            fontSize: 88,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            color: SIP_PALETTE[950],
            lineHeight: 1,
            marginBottom: 20,
          }}
        >
          {SITE_NAME}
        </div>

        <div
          style={{
            fontSize: 34,
            fontWeight: 600,
            color: SIP_PALETTE[800],
            lineHeight: 1.25,
            marginBottom: 16,
          }}
        >
          {SITE_DESCRIPTION}
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            color: SIP_PALETTE[700],
            opacity: 0.82,
            lineHeight: 1.3,
          }}
        >
          {SITE_DESCRIPTION_ES}
        </div>
      </div>
    </div>
  );
}

export function SipMascotBrandArt({
  variant,
  width,
  height,
}: SipMascotBrandArtProps) {
  if (variant === "share") {
    return <ShareBrandArt width={width} height={height} />;
  }

  return (
    <IconBrandArt
      width={width}
      height={height}
      maskable={variant === "maskable"}
    />
  );
}
