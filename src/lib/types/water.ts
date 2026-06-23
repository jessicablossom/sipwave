export type SetupMethod = "manual" | "calculated";

export interface UserProfile {
  dailyGoalMl: number;
  onboardedAt: string;
  setupMethod: SetupMethod;
}

export interface WaterEntry {
  id: string;
  amountMl: number;
  timestamp: string;
}

export interface DayLog {
  date: string;
  entries: WaterEntry[];
}

export interface AppState {
  profile: UserProfile | null;
  logs: Record<string, DayLog>;
}

export interface BodyMetrics {
  weightKg: number;
  heightCm: number;
  age: number;
}

export interface WeekDaySummary {
  date: string;
  label: string;
  totalMl: number;
  goalMl: number;
  goalMet: boolean;
  isToday: boolean;
  isFuture: boolean;
}
