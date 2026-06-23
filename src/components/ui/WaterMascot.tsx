"use client";

import type { MascotMood } from "@/lib/types/mascot";
import { SipDropMascot } from "@/components/illustrations";

interface WaterMascotProps {
  mood?: MascotMood;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_PX = {
  sm: 72,
  md: 96,
  lg: 128,
} as const;

const MOOD_CLASSES: Record<MascotMood, string> = {
  idle: "animate-mascot-idle",
  happy: "animate-mascot-bounce",
  splash: "animate-mascot-wiggle",
  irritated: "animate-zen-catch-stunned",
};

export function WaterMascot({
  mood = "idle",
  size = "md",
  className = "",
}: WaterMascotProps) {
  return (
    <div
      className={`inline-flex ${MOOD_CLASSES[mood]} ${className}`}
      role="img"
      aria-hidden
    >
      <SipDropMascot mood={mood} size={SIZE_PX[size]} />
    </div>
  );
}
