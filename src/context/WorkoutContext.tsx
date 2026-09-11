// src/context/WorkoutContext.tsx
import { ReactNode, createContext, useContext, useState } from "react";
import {
  WorkoutSession,
  workoutHistory as initialData,
} from "../data/workouts";

type WorkoutContextType = {
  workouts: WorkoutSession[];
  addWorkout: (session: WorkoutSession) => void;
  updateWorkout: (id: string, updated: Omit<WorkoutSession, "id">) => void;
  deleteWorkout: (id: string) => void;
  getWorkoutById: (id: string) => WorkoutSession | undefined;
};

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

export function WorkoutProvider({ children }: { children: ReactNode }) {
  const [workouts, setWorkouts] = useState<WorkoutSession[]>(initialData);

  function addWorkout(session: WorkoutSession) {
    setWorkouts((prev) => [session, ...prev]);
  }

  function updateWorkout(id: string, updated: Omit<WorkoutSession, "id">) {
    setWorkouts((prev) =>
      prev.map((w) => (w.id === id ? { ...updated, id } : w)),
    );
  }

  function deleteWorkout(id: string) {
    setWorkouts((prev) => prev.filter((w) => w.id !== id));
  }

  function getWorkoutById(id: string) {
    return workouts.find((w) => w.id === id);
  }

  return (
    <WorkoutContext.Provider
      value={{
        workouts,
        addWorkout,
        updateWorkout,
        deleteWorkout,
        getWorkoutById,
      }}
    >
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
