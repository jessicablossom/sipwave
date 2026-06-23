"use client";

import type { WaterEntry } from "@/lib/types/water";
import { LOCALE_TO_BCP47 } from "@/lib/constants/locale";
import { WaterDropIcon, iconSizes } from "@/components/icons";
import { useLocale } from "@/contexts/LocaleContext";
import { WaterMascot } from "@/components/ui/WaterMascot";

interface TodayEntriesProps {
  entries: WaterEntry[];
  onRemove: (entryId: string) => void;
}

export function TodayEntries({ entries, onRemove }: TodayEntriesProps) {
  const { locale, t, format } = useLocale();

  const formatTime = (iso: string): string =>
    new Date(iso).toLocaleTimeString(LOCALE_TO_BCP47[locale], {
      hour: "2-digit",
      minute: "2-digit",
    });

  if (entries.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 py-4 text-center">
        <WaterMascot mood="idle" size="sm" />
        <p className="text-sm font-bold leading-relaxed text-sip-800/60">
          {t.noEntriesToday}
        </p>
      </div>
    );
  }

  return (
    <ul className="max-h-40 space-y-2 overflow-y-auto lg:max-h-56">
      {[...entries].reverse().map((entry) => (
        <li
          key={entry.id}
          className="flex items-center justify-between rounded-2xl border-2 border-white/35 bg-white/25 px-3 py-2 shadow-[0_3px_0_var(--sip-shadow)]"
        >
          <div className="flex items-center gap-2">
            <WaterDropIcon size={iconSizes.sm} className="shrink-0 text-sip-500" />
            <div>
              <span className="font-extrabold text-sip-900">
                +{entry.amountMl} ml
              </span>
              <span className="ml-2 text-xs font-semibold text-sip-700/55">
                {formatTime(entry.timestamp)}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onRemove(entry.id)}
            className="rounded-xl px-2 py-1 text-sm font-bold text-sip-700/45 transition hover:bg-white/30 hover:text-sip-error active:scale-95"
            aria-label={format(t.removeEntryAria, { amount: entry.amountMl })}
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
