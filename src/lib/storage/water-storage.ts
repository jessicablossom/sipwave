import { STORAGE_KEY } from "@/lib/constants/water";
import { formatDateKey } from "@/lib/dates";
import type { AppState, DayLog, UserProfile, WaterEntry } from "@/lib/types/water";

const EMPTY_STATE: AppState = {
  profile: null,
  logs: {},
};

function isValidAppState(value: unknown): value is AppState {
  if (!value || typeof value !== "object") return false;
  const state = value as AppState;
  return typeof state.logs === "object" && state.logs !== null;
}

export function loadAppState(): AppState {
  if (typeof window === "undefined") return EMPTY_STATE;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;

    const parsed: unknown = JSON.parse(raw);
    if (!isValidAppState(parsed)) return EMPTY_STATE;

    return parsed;
  } catch {
    return EMPTY_STATE;
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function setUserProfile(
  state: AppState,
  profile: UserProfile,
): AppState {
  return { ...state, profile };
}

export function getDayLog(state: AppState, dateKey: string): DayLog {
  return state.logs[dateKey] ?? { date: dateKey, entries: [] };
}

export function getDayTotalMl(state: AppState, dateKey: string): number {
  return getDayLog(state, dateKey).entries.reduce(
    (sum, entry) => sum + entry.amountMl,
    0,
  );
}

export function addWaterEntry(
  state: AppState,
  amountMl: number,
  date: Date = new Date(),
): AppState {
  const dateKey = formatDateKey(date);
  const dayLog = getDayLog(state, dateKey);
  const entry: WaterEntry = {
    id: crypto.randomUUID(),
    amountMl,
    timestamp: date.toISOString(),
  };

  return {
    ...state,
    logs: {
      ...state.logs,
      [dateKey]: {
        ...dayLog,
        entries: [...dayLog.entries, entry],
      },
    },
  };
}

export function removeWaterEntry(
  state: AppState,
  dateKey: string,
  entryId: string,
): AppState {
  const dayLog = getDayLog(state, dateKey);
  const entries = dayLog.entries.filter((entry) => entry.id !== entryId);

  if (entries.length === 0) {
    const { [dateKey]: _, ...restLogs } = state.logs;
    return { ...state, logs: restLogs };
  }

  return {
    ...state,
    logs: {
      ...state.logs,
      [dateKey]: { ...dayLog, entries },
    },
  };
}

export function resetAppState(): AppState {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
  return EMPTY_STATE;
}
