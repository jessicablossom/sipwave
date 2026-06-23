import { SIP_PALETTE } from "@/lib/constants/colors";

interface HydrationHeroIllustrationProps {
  className?: string;
}

export function HydrationHeroIllustration({
  className = "",
}: HydrationHeroIllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full max-w-xs ${className}`}
      aria-hidden
    >
      <ellipse cx="160" cy="128" rx="120" ry="10" fill={SIP_PALETTE[500]} fillOpacity="0.1" />
      <path
        d="M0 95 Q40 78 80 92 T160 88 T240 94 T320 86 V140 H0 Z"
        fill="url(#waveFill)"
        fillOpacity="0.55"
      />
      <path
        d="M0 108 Q50 96 100 106 T200 102 T320 98 V140 H0 Z"
        fill="url(#waveFill2)"
        fillOpacity="0.75"
      />
      <rect x="118" y="42" width="84" height="58" rx="18" fill="white" fillOpacity="0.55" stroke="white" strokeOpacity="0.8" strokeWidth="2" />
      <path d="M132 58h56M132 72h40" stroke={SIP_PALETTE[400]} strokeWidth="3" strokeLinecap="round" />
      <circle cx="160" cy="28" r="18" fill={SIP_PALETTE[400]} fillOpacity="0.25" />
      <path
        d="M160 8c0 0-14 16-14 28a14 14 0 0 0 28 0c0-12-14-28-14-28Z"
        fill={SIP_PALETTE[500]}
      />
      <defs>
        <linearGradient id="waveFill" x1="0" y1="80" x2="320" y2="140">
          <stop stopColor={SIP_PALETTE[300]} />
          <stop stopColor={SIP_PALETTE[400]} />
        </linearGradient>
        <linearGradient id="waveFill2" x1="0" y1="100" x2="320" y2="140">
          <stop stopColor={SIP_PALETTE[400]} />
          <stop stopColor={SIP_PALETTE[500]} />
        </linearGradient>
      </defs>
    </svg>
  );
}
