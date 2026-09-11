// src/utils/stats.ts
import { WorkoutSession } from "../data/workouts";

// Volume = total beban yang diangkat (set x reps x kg), dijumlah semua exercise
export function calculateSessionVolume(session: WorkoutSession): number {
  return session.exercises.reduce(
    (total, ex) => total + ex.sets * ex.reps * ex.weight,
    0,
  );
}

export function getWeekLabel(dateStr: string): string {
  const date = new Date(dateStr);
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(date.setDate(diff));
  return monday.toISOString().split("T")[0];
}

export type WeeklyVolume = {
  weekLabel: string;
  displayLabel: string;
  totalVolume: number;
};

export function getWeeklyVolumes(sessions: WorkoutSession[]): WeeklyVolume[] {
  const map = new Map<string, number>();

  sessions.forEach((session) => {
    const week = getWeekLabel(session.date);
    const volume = calculateSessionVolume(session);
    map.set(week, (map.get(week) || 0) + volume);
  });

  const result: WeeklyVolume[] = Array.from(map.entries()).map(
    ([week, total]) => {
      const date = new Date(week);
      return {
        weekLabel: week,
        displayLabel: date.toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
        }),
        totalVolume: total,
      };
    },
  );

  return result.sort((a, b) => a.weekLabel.localeCompare(b.weekLabel));
}
