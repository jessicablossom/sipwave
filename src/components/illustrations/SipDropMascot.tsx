"use client";

import { useId } from "react";
import { SIP_PALETTE } from "@/lib/constants/colors";
import type { MascotMood } from "@/lib/types/mascot";
import { SipDropFace } from "./sip-drop-face";

interface SipDropMascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
}

export function SipDropMascot({
  mood = "idle",
  size = 112,
  className = "",
}: SipDropMascotProps) {
  const uid = useId().replace(/:/g, "");
  const gradientId = `sip-drop-body-${uid}`;
  const glowId = `sip-drop-glow-${uid}`;

  return (
    <svg
      width={size}
      height={size * 1.12}
      viewBox="0 0 120 134"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="30" y1="8" x2="92" y2="118">
          <stop offset="0%" stopColor={SIP_PALETTE[200]} />
          <stop offset="45%" stopColor={SIP_PALETTE[400]} />
          <stop offset="100%" stopColor={SIP_PALETTE[600]} />
        </linearGradient>
        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="8"
            floodColor={SIP_PALETTE[500]}
            floodOpacity="0.25"
          />
        </filter>
      </defs>

      <ellipse
        cx="60"
        cy="122"
        rx="32"
        ry="7"
        fill={SIP_PALETTE[600]}
        fillOpacity="0.12"
      />

      <g filter={`url(#${glowId})`}>
        <path
          d="M60 10c0 0-36 42-36 72a36 36 0 0 0 72 0c0-30-36-72-36-72Z"
          fill={`url(#${gradientId})`}
        />
        <ellipse cx="44" cy="52" rx="10" ry="16" fill="white" fillOpacity="0.38" />
        <ellipse cx="48" cy="48" rx="4" ry="6" fill="white" fillOpacity="0.55" />
      </g>

      <SipDropFace mood={mood} />
    </svg>
  );
}
