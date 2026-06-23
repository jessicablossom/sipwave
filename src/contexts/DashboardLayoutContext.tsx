"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  readDashboardCardOrder,
  reorderDashboardCards,
  writeDashboardCardOrder,
  type DashboardCardId,
} from "@/lib/dashboard-layout";

interface DashboardLayoutContextValue {
  isEditMode: boolean;
  setEditMode: (value: boolean) => void;
  toggleEditMode: () => void;
  cardOrder: DashboardCardId[];
  reorderCards: (activeId: DashboardCardId, overId: DashboardCardId) => void;
  isDashboardMounted: boolean;
  setDashboardMounted: (value: boolean) => void;
}

const DashboardLayoutContext = createContext<DashboardLayoutContextValue | null>(
  null,
);

export function DashboardLayoutProvider({ children }: { children: ReactNode }) {
  const [isEditMode, setEditMode] = useState(false);
  const [cardOrder, setCardOrder] = useState<DashboardCardId[]>([]);
  const [isDashboardMounted, setDashboardMounted] = useState(false);

  useEffect(() => {
    setCardOrder(readDashboardCardOrder());
  }, []);

  useEffect(() => {
    if (!isDashboardMounted && isEditMode) {
      setEditMode(false);
    }
  }, [isDashboardMounted, isEditMode]);

  const reorderCards = useCallback(
    (activeId: DashboardCardId, overId: DashboardCardId) => {
      setCardOrder((current) => {
        const next = reorderDashboardCards(current, activeId, overId);
        writeDashboardCardOrder(next);
        return next;
      });
    },
    [],
  );

  const toggleEditMode = useCallback(() => {
    setEditMode((current) => !current);
  }, []);

  const value = useMemo(
    () => ({
      isEditMode,
      setEditMode,
      toggleEditMode,
      cardOrder,
      reorderCards,
      isDashboardMounted,
      setDashboardMounted,
    }),
    [
      cardOrder,
      isDashboardMounted,
      isEditMode,
      reorderCards,
      toggleEditMode,
    ],
  );

  return (
    <DashboardLayoutContext.Provider value={value}>
      {children}
    </DashboardLayoutContext.Provider>
  );
}

export function useDashboardLayout(): DashboardLayoutContextValue {
  const context = useContext(DashboardLayoutContext);

  if (!context) {
    throw new Error("useDashboardLayout must be used within DashboardLayoutProvider");
  }

  return context;
}
