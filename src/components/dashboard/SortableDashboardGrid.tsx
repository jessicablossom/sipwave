"use client";

import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useDashboardLayout } from "@/contexts/DashboardLayoutContext";
import {
  DASHBOARD_CARD_MIN_HEIGHT_CLASS,
  type DashboardCardId,
} from "@/lib/dashboard-layout";

const CARD_GRID_CLASS: Record<DashboardCardId, string> = {
  ring: "lg:col-span-6",
  addWater: "lg:col-span-6",
  todayLog: "lg:col-span-6",
  weekly: "lg:col-span-6",
};

const GRID_CLASS = "grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-5";

interface SortableDashboardGridProps {
  cards: Record<DashboardCardId, ReactNode>;
}

export function SortableDashboardGrid({ cards }: SortableDashboardGridProps) {
  const { isEditMode, cardOrder, reorderCards } = useDashboardLayout();
  const [draggingId, setDraggingId] = useState<DashboardCardId | null>(null);
  const [dragOffsetY, setDragOffsetY] = useState(0);
  const itemRefs = useRef<Partial<Record<DashboardCardId, HTMLDivElement>>>({});
  const dragStartY = useRef(0);

  const findCardAtPointer = (
    clientX: number,
    clientY: number,
  ): DashboardCardId | null => {
    for (const id of cardOrder) {
      const node = itemRefs.current[id];
      if (!node) {
        continue;
      }

      const rect = node.getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        return id;
      }
    }

    return null;
  };

  const handlePointerDown =
    (id: DashboardCardId) => (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!isEditMode) {
        return;
      }

      event.preventDefault();
      setDraggingId(id);
      dragStartY.current = event.clientY;
      setDragOffsetY(0);
      event.currentTarget.setPointerCapture(event.pointerId);
    };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingId) {
      return;
    }

    const offset = event.clientY - dragStartY.current;
    setDragOffsetY(offset);

    const overId = findCardAtPointer(event.clientX, event.clientY);
    if (overId && overId !== draggingId) {
      reorderCards(draggingId, overId);
      dragStartY.current = event.clientY;
      setDragOffsetY(0);
    }
  };

  const endDrag = () => {
    setDraggingId(null);
    setDragOffsetY(0);
  };

  return (
    <div className={GRID_CLASS}>
      {cardOrder.map((id) => {
        const isDragging = draggingId === id;

        return (
          <div
            key={id}
            ref={(node) => {
              if (node) {
                itemRefs.current[id] = node;
              }
            }}
            className={`${CARD_GRID_CLASS[id]} ${DASHBOARD_CARD_MIN_HEIGHT_CLASS[id]} ${
              isEditMode && !isDragging ? "animate-dashboard-wiggle" : ""
            }`}
            style={
              isDragging
                ? {
                    transform: `translateY(${dragOffsetY}px) scale(1.02)`,
                    zIndex: 30,
                    transition: "transform 0s",
                  }
                : undefined
            }
          >
            <div
              role={isEditMode ? "button" : undefined}
              tabIndex={isEditMode ? 0 : undefined}
              aria-grabbed={isDragging}
              onPointerDown={handlePointerDown(id)}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              className={
                isEditMode
                  ? "zen-dashboard-edit-card h-full touch-none cursor-grab rounded-[1.5rem] border-2 border-dashed border-sip-400/40 bg-white/25 p-1 active:cursor-grabbing"
                  : "h-full"
              }
            >
              <div
                className={
                  isEditMode
                    ? "pointer-events-none h-full select-none opacity-95"
                    : "h-full"
                }
              >
                {cards[id]}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
