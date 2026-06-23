"use client";

import { useEffect } from "react";
import { ZenCatchGame } from "@/components/game/ZenCatchGame";
import { GLASS_CARD } from "@/lib/constants/theme";

interface ZenCatchModalProps {
  open: boolean;
  onClose: () => void;
}

export function ZenCatchModal({ open, onClose }: ZenCatchModalProps) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col sm:items-center sm:justify-center sm:p-5">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-sip-950/30 backdrop-blur-sm sm:bg-sip-950/25"
        onClick={onClose}
      />

      <div
        className={`relative z-10 flex min-h-0 w-full flex-1 flex-col sm:flex-initial sm:max-h-[92dvh] ${GLASS_CARD} rounded-none border-x-0 border-b-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:max-w-xl sm:rounded-[2rem] sm:border sm:p-6 lg:max-w-2xl`}
        role="dialog"
        aria-modal="true"
      >
        <ZenCatchGame onClose={onClose} />
      </div>
    </div>
  );
}
