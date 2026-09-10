// src/context/WorkoutContext.tsx
import { ReactNode, createContext, useContext, useState } from "react";
import {
  WorkoutSession,
  workoutHistory as initialData,
} from "../data/workouts";

type WorkoutContextType = {
  workouts: WorkoutSession[];
  addWorkout: (session: WorkoutSession) => void;
};

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

export function WorkoutProvider({ children }: { children: ReactNode }) {
  const [workouts, setWorkouts] = useState<WorkoutSession[]>(initialData);

  function addWorkout(session: WorkoutSession) {
    setWorkouts((prev) => [session, ...prev]);
  }

  return (
    <WorkoutContext.Provider value={{ workouts, addWorkout }}>
      {children}
    </WorkoutContext.Provider>
  );
}

export function useWorkouts() {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error("useWorkouts must be used within WorkoutProvider");
  }
  return context;
}
