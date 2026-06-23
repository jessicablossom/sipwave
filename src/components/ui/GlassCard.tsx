import type { ReactNode } from "react";
import { GLASS_CARD, GLASS_CARD_HERO } from "@/lib/constants/theme";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "hero";
}

export function GlassCard({
  children,
  className = "",
  variant = "default",
}: GlassCardProps) {
  const shell = variant === "hero" ? GLASS_CARD_HERO : GLASS_CARD;

  return (
    <div className={`relative overflow-hidden p-4 lg:p-6 ${shell} ${className}`}>
      {variant === "hero" ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-sip-300/25 blur-3xl"
        />
      ) : null}
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
