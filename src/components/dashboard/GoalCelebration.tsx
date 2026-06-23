"use client";

import { WaterDropIcon } from "@/components/icons";

interface GoalCelebrationProps {
  active: boolean;
}

export function GoalCelebration({ active }: GoalCelebrationProps) {
  if (!active) {
    return null;
  }

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-visible"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          className="animate-celebrate-float absolute left-1/2 top-1/2 text-sip-400"
          style={{
            animationDelay: `${index * 0.15}s`,
            ["--celebrate-x" as string]: `${(index - 2) * 28}px`,
          }}
        >
          <WaterDropIcon size={index % 2 === 0 ? 18 : 14} />
        </span>
      ))}
    </div>
  );
}
