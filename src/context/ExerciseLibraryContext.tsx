// src/context/ExerciseLibraryContext.tsx
import { ReactNode, createContext, useContext, useState } from "react";
import {
  LibraryExercise,
  defaultExerciseLibrary,
} from "../data/exerciseLibrary";

type ExerciseLibraryContextType = {
  exercises: LibraryExercise[];
  addCustomExercise: (name: string) => LibraryExercise;
};

const ExerciseLibraryContext = createContext<
  ExerciseLibraryContextType | undefined
>(undefined);

export function ExerciseLibraryProvider({ children }: { children: ReactNode }) {
  const [exercises, setExercises] = useState<LibraryExercise[]>(
    defaultExerciseLibrary,
  );

  function addCustomExercise(name: string): LibraryExercise {
    const newExercise: LibraryExercise = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      muscleGroup: "Custom",
      isCustom: true,
    };
    setExercises((prev) => [...prev, newExercise]);
    return newExercise;
  }

  return (
    <ExerciseLibraryContext.Provider value={{ exercises, addCustomExercise }}>
      {children}
    </ExerciseLibraryContext.Provider>
  );
}

export function useExerciseLibrary() {
  const context = useContext(ExerciseLibraryContext);
  if (!context) {
    throw new Error(
      "useExerciseLibrary must be used within ExerciseLibraryProvider",
    );
  }
  return context;
}
