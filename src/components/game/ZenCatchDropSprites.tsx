"use client";

import { useId } from "react";
import { SIP_PALETTE, SIP_SEMANTIC } from "@/lib/constants/colors";
import type { DropKind } from "@/lib/zen-catch/types";

interface ZenCatchDropSpriteProps {
  kind: DropKind;
  className?: string;
}

export function ZenCatchWaterDropSprite({ className = "" }: { className?: string }) {
  const gradientId = `zen-catch-water-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 24 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-full drop-shadow-[0_6px_14px_rgba(14,165,233,0.55)] ${className}`}
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="12" y1="2" x2="12" y2="26">
          <stop stopColor={SIP_PALETTE[300]} />
          <stop stopColor={SIP_PALETTE[500]} />
          <stop offset="1" stopColor={SIP_PALETTE[700]} />
        </linearGradient>
      </defs>
      <path
        d="M12 1.5C12 1.5 4.5 10.5 4.5 16a7.5 7.5 0 1 0 15 0C19.5 10.5 12 1.5 12 1.5Z"
        fill={`url(#${gradientId})`}
        stroke="white"
        strokeOpacity="0.75"
        strokeWidth="1.8"
      />
      <path
        d="M8.5 14.5c0-1.6 1.8-3.6 3.5-4.8"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
    </svg>
  );
}

export function ZenCatchSunHazardSprite({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-full drop-shadow-[0_6px_14px_rgba(245,158,11,0.55)] ${className}`}
      aria-hidden
    >
      <circle cx="14" cy="14" r="7" fill={SIP_SEMANTIC.warmGlow} stroke="#f59e0b" strokeWidth="2" />
      {Array.from({ length: 8 }, (_, index) => {
        const angle = (index / 8) * Math.PI * 2;
        const x1 = 14 + Math.cos(angle) * 9.5;
        const y1 = 14 + Math.sin(angle) * 9.5;
        const x2 = 14 + Math.cos(angle) * 13;
        const y2 = 14 + Math.sin(angle) * 13;

        return (
          <line
            key={index}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

export function ZenCatchDropSprite({ kind, className = "" }: ZenCatchDropSpriteProps) {
  if (kind === "sun") {
    return <ZenCatchSunHazardSprite className={className} />;
  }

  return <ZenCatchWaterDropSprite className={className} />;
}
