// src/data/exerciseLibrary.ts

export type MuscleGroup =
  | "Dada"
  | "Punggung"
  | "Bahu"
  | "Bisep"
  | "Trisep"
  | "Kaki"
  | "Perut"
  | "Custom";

export type LibraryExercise = {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  isCustom?: boolean;
};

export const defaultExerciseLibrary: LibraryExercise[] = [
  // Dada
  { id: "bench-press", name: "Bench Press", muscleGroup: "Dada" },
  {
    id: "incline-bench-press",
    name: "Incline Bench Press",
    muscleGroup: "Dada",
  },
  { id: "chest-fly", name: "Chest Fly", muscleGroup: "Dada" },
  { id: "push-up", name: "Push Up", muscleGroup: "Dada" },

  // Punggung
  { id: "deadlift", name: "Deadlift", muscleGroup: "Punggung" },
  { id: "lat-pulldown", name: "Lat Pulldown", muscleGroup: "Punggung" },
  { id: "barbell-row", name: "Barbell Row", muscleGroup: "Punggung" },
  { id: "pull-up", name: "Pull Up", muscleGroup: "Punggung" },

  // Bahu
  { id: "shoulder-press", name: "Shoulder Press", muscleGroup: "Bahu" },
  { id: "lateral-raise", name: "Lateral Raise", muscleGroup: "Bahu" },
  { id: "front-raise", name: "Front Raise", muscleGroup: "Bahu" },

  // Bisep
  { id: "barbell-curl", name: "Barbell Curl", muscleGroup: "Bisep" },
  { id: "dumbbell-curl", name: "Dumbbell Curl", muscleGroup: "Bisep" },
  { id: "hammer-curl", name: "Hammer Curl", muscleGroup: "Bisep" },

  // Trisep
  { id: "tricep-pushdown", name: "Tricep Pushdown", muscleGroup: "Trisep" },
  { id: "skull-crusher", name: "Skull Crusher", muscleGroup: "Trisep" },
  { id: "dips", name: "Dips", muscleGroup: "Trisep" },

  // Kaki
  { id: "squat", name: "Squat", muscleGroup: "Kaki" },
  { id: "leg-press", name: "Leg Press", muscleGroup: "Kaki" },
  { id: "lunges", name: "Lunges", muscleGroup: "Kaki" },
  { id: "leg-curl", name: "Leg Curl", muscleGroup: "Kaki" },
  { id: "calf-raise", name: "Calf Raise", muscleGroup: "Kaki" },

  // Perut
  { id: "plank", name: "Plank", muscleGroup: "Perut" },
  { id: "crunches", name: "Crunches", muscleGroup: "Perut" },
  { id: "leg-raise", name: "Leg Raise", muscleGroup: "Perut" },
];

export const muscleGroups: MuscleGroup[] = [
  "Dada",
  "Punggung",
  "Bahu",
  "Bisep",
  "Trisep",
  "Kaki",
  "Perut",
  "Custom",
];
