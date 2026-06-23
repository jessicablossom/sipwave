"use client";

import { LayoutEditIcon, iconSizes } from "@/components/icons";
import { useLocale } from "@/contexts/LocaleContext";
import { useDashboardLayout } from "@/contexts/DashboardLayoutContext";
import { GLASS_TRIGGER } from "@/lib/constants/theme";

export function DashboardEditToggle() {
  const { t } = useLocale();
  const { isEditMode, toggleEditMode, isDashboardMounted } = useDashboardLayout();

  if (!isDashboardMounted) {
    return null;
  }

  return (
    <button
      type="button"
      aria-label={isEditMode ? t.doneEditLayout : t.editLayout}
      aria-pressed={isEditMode}
      onClick={toggleEditMode}
      className={
        isEditMode
          ? "flex h-9 items-center gap-1.5 rounded-full border border-sip-500/45 bg-sip-500/20 px-3 py-1.5 text-xs font-semibold text-sip-900 shadow-[0_8px_24px_-12px_rgba(14,165,233,0.35)] ring-1 ring-inset ring-sip-400/30 backdrop-blur-xl transition hover:bg-sip-500/30"
          : `flex h-9 items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sip-900 shadow-[0_8px_24px_-12px_rgba(14,165,233,0.2)] transition hover:bg-white/60 ${GLASS_TRIGGER}`
      }
    >
      <LayoutEditIcon size={iconSizes.sm} className="text-current" />
      <span>{isEditMode ? t.doneEditLayout : t.editLayout}</span>
    </button>
  );
}
