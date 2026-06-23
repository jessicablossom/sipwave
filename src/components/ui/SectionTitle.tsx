import type { ReactNode } from "react";

interface SectionTitleProps {
  icon: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SectionTitle({ icon, children, className = "" }: SectionTitleProps) {
  return (
    <h2
      className={`flex items-center gap-3 text-base font-semibold tracking-tight text-sip-950/90 ${className}`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sip-400/20 to-sip-400/10 text-sip-600 ring-1 ring-inset ring-white/60">
        {icon}
      </span>
      {children}
    </h2>
  );
}
