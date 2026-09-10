// src/data/workouts.ts

export type Exercise = {
  name: string;
  sets: number;
  reps: number;
  weight: number; // kg
};

export type WorkoutSession = {
  id: string;
  title: string;
  date: string; // format: "2026-09-08"
  exercises: Exercise[];
};

export const workoutHistory: WorkoutSession[] = [
  {
    id: "1",
    title: "Push Day",
    date: "2026-09-09",
    exercises: [
      { name: "Bench Press", sets: 4, reps: 8, weight: 60 },
      { name: "Shoulder Press", sets: 3, reps: 10, weight: 20 },
    ],
  },
  {
    id: "2",
    title: "Pull Day",
    date: "2026-09-07",
    exercises: [
      { name: "Deadlift", sets: 4, reps: 6, weight: 80 },
      { name: "Lat Pulldown", sets: 3, reps: 12, weight: 45 },
    ],
  },
  {
    id: "3",
    title: "Leg Day",
    date: "2026-09-05",
    exercises: [
      { name: "Squat", sets: 5, reps: 5, weight: 70 },
      { name: "Leg Press", sets: 3, reps: 12, weight: 90 },
    ],
  },
];
