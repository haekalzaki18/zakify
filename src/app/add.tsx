// src/app/add.tsx
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Card from "../components/Card";
import ExercisePicker from "../components/ExercisePicker";
import { useWorkouts } from "../context/WorkoutContext";
import { Exercise } from "../data/workouts";
import { colors, radius, spacing, typography } from "../theme/theme";

type FormExercise = Exercise & { libraryId?: string };

export default function AddWorkoutScreen() {
  const { addWorkout } = useWorkouts();

  const [title, setTitle] = useState("");
  const [exercises, setExercises] = useState<FormExercise[]>([
    { name: "", sets: 0, reps: 0, weight: 0 },
  ]);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  function updateExercise(index: number, field: keyof Exercise, value: string) {
    setExercises((prev) =>
      prev.map((ex, i) =>
        i === index
          ? { ...ex, [field]: field === "name" ? value : Number(value) || 0 }
          : ex,
      ),
    );
  }

  function openPickerFor(index: number) {
    setActiveIndex(index);
    setPickerVisible(true);
  }

  function handleExerciseSelected(exercise: { id: string; name: string }) {
    if (activeIndex === null) return;
    setExercises((prev) =>
      prev.map((ex, i) =>
        i === activeIndex
          ? { ...ex, name: exercise.name, libraryId: exercise.id }
          : ex,
      ),
    );
  }

  function addExerciseRow() {
    setExercises((prev) => [
      ...prev,
      { name: "", sets: 0, reps: 0, weight: 0 },
    ]);
  }

  function removeExerciseRow(index: number) {
    setExercises((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSubmit() {
    if (!title.trim()) {
      Alert.alert("Lengkapi form", "Nama latihan tidak boleh kosong.");
      return;
    }
    const validExercises = exercises.filter((ex) => ex.name.trim() !== "");
    if (validExercises.length === 0) {
      Alert.alert("Lengkapi form", "Tambahkan minimal satu latihan.");
      return;
    }

    addWorkout({
      id: Date.now().toString(),
      title: title.trim(),
      date: new Date().toISOString().split("T")[0],
      exercises: validExercises.map(({ name, sets, reps, weight }) => ({
        name,
        sets,
        reps,
        weight,
      })),
    });

    setTitle("");
    setExercises([{ name: "", sets: 0, reps: 0, weight: 0 }]);
    router.push("/history");
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Tambah Latihan</Text>
      <Text style={styles.subtitle}>Catat sesi latihan hari ini</Text>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.label}>Nama Sesi</Text>
        <TextInput
          style={styles.input}
          placeholder="Push Day, Leg Day, dll"
          placeholderTextColor={colors.textMuted}
          value={title}
          onChangeText={setTitle}
        />
      </Card>

      <Text style={styles.sectionLabel}>Latihan</Text>

      {exercises.map((ex, index) => (
        <Card key={index} variant="flat" style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <Text style={styles.exerciseIndex}>#{index + 1}</Text>
            {exercises.length > 1 && (
              <Pressable onPress={() => removeExerciseRow(index)}>
                <Text style={styles.removeText}>Hapus</Text>
              </Pressable>
            )}
          </View>

          <Pressable
            style={styles.exercisePickerButton}
            onPress={() => openPickerFor(index)}
          >
            <Text
              style={
                ex.name
                  ? styles.exercisePickerTextFilled
                  : styles.exercisePickerTextEmpty
              }
            >
              {ex.name || "Pilih nama latihan..."}
            </Text>
          </Pressable>

          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.inputSmall]}
              placeholder="Set"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
              value={ex.sets ? String(ex.sets) : ""}
              onChangeText={(v) => updateExercise(index, "sets", v)}
            />
            <TextInput
              style={[styles.input, styles.inputSmall]}
              placeholder="Reps"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
              value={ex.reps ? String(ex.reps) : ""}
              onChangeText={(v) => updateExercise(index, "reps", v)}
            />
            <TextInput
              style={[styles.input, styles.inputSmall]}
              placeholder="Kg"
              placeholderTextColor={colors.textMuted}
              keyboardType="numeric"
              value={ex.weight ? String(ex.weight) : ""}
              onChangeText={(v) => updateExercise(index, "weight", v)}
            />
          </View>
        </Card>
      ))}

      <Pressable style={styles.addButton} onPress={addExerciseRow}>
        <Text style={styles.addButtonText}>+ Tambah Latihan Lain</Text>
      </Pressable>

      <Pressable style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Simpan Sesi</Text>
      </Pressable>

      <ExercisePicker
        visible={pickerVisible}
        onClose={() => setPickerVisible(false)}
        onSelect={handleExerciseSelected}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { ...typography.h1, color: colors.textPrimary },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  sectionLabel: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.surfaceFlat,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    color: colors.textPrimary,
    ...typography.body,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: { flexDirection: "row", gap: spacing.sm },
  inputSmall: { flex: 1 },
  exerciseCard: { marginBottom: spacing.sm },
  exerciseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  exerciseIndex: { ...typography.bodyBold, color: colors.textSecondary },
  removeText: { ...typography.caption, color: colors.danger },
  exercisePickerButton: {
    backgroundColor: colors.surfaceFlat,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  exercisePickerTextFilled: { ...typography.body, color: colors.textPrimary },
  exercisePickerTextEmpty: { ...typography.body, color: colors.textMuted },
  addButton: { paddingVertical: spacing.sm, alignItems: "center" },
  addButtonText: { ...typography.bodyBold, color: colors.primaryLight },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: "center",
    marginTop: spacing.lg,
  },
  submitButtonText: { ...typography.bodyBold, color: colors.textPrimary },
});
