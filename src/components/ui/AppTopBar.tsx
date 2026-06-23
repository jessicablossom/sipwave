"use client";

import { DashboardEditToggle } from "@/components/ui/DashboardEditToggle";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export function AppTopBar() {
  return (
    <div className="fixed right-4 top-4 z-50 flex items-center gap-2 pt-[env(safe-area-inset-top)]">
      <DashboardEditToggle />
      <LanguageSwitcher />
    </div>
  );
}
