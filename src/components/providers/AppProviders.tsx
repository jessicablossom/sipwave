"use client";

import { LocaleProvider } from "@/contexts/LocaleContext";
import { DashboardLayoutProvider } from "@/contexts/DashboardLayoutContext";
import { AppTopBar } from "@/components/ui/AppTopBar";
import { SiteFooter } from "@/components/ui/SiteFooter";
import type { ReactNode } from "react";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <LocaleProvider>
      <DashboardLayoutProvider>
        <div className="relative z-10 flex min-h-full flex-col">
          <AppTopBar />
          {children}
          <SiteFooter />
        </div>
      </DashboardLayoutProvider>
    </LocaleProvider>
  );
}
