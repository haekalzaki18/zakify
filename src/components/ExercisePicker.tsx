// src/components/ExercisePicker.tsx
import { useState } from "react";
import {
  Modal,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useExerciseLibrary } from "../context/ExerciseLibraryContext";
import { LibraryExercise, muscleGroups } from "../data/exerciseLibrary";
import { colors, radius, spacing, typography } from "../theme/theme";

type ExercisePickerProps = {
  visible: boolean;
  onClose: () => void;
  onSelect: (exercise: LibraryExercise) => void;
};

export default function ExercisePicker({
  visible,
  onClose,
  onSelect,
}: ExercisePickerProps) {
  const { exercises, addCustomExercise } = useExerciseLibrary();
  const [search, setSearch] = useState("");

  const filtered = exercises.filter((ex) =>
    ex.name.toLowerCase().includes(search.toLowerCase()),
  );

  const sections = muscleGroups
    .map((group) => ({
      title: group,
      data: filtered.filter((ex) => ex.muscleGroup === group),
    }))
    .filter((section) => section.data.length > 0);

  const canAddCustom = search.trim().length > 0 && filtered.length === 0;

  function handleSelect(exercise: LibraryExercise) {
    onSelect(exercise);
    setSearch("");
    onClose();
  }

  function handleAddCustom() {
    const newExercise = addCustomExercise(search.trim());
    handleSelect(newExercise);
  }

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Pilih Latihan</Text>
            <Pressable onPress={onClose}>
              <Text style={styles.closeText}>Tutup</Text>
            </Pressable>
          </View>

          <TextInput
            style={styles.searchInput}
            placeholder="Cari atau ketik nama latihan baru..."
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
            autoFocus
          />

          {canAddCustom && (
            <Pressable style={styles.customButton} onPress={handleAddCustom}>
              <Text style={styles.customButtonText}>
                + Tambah "{search.trim()}" sebagai latihan baru
              </Text>
            </Pressable>
          )}

          <SectionList
            sections={sections}
            keyExtractor={(item) => item.id}
            renderSectionHeader={({ section }) => (
              <Text style={styles.sectionHeader}>{section.title}</Text>
            )}
            renderItem={({ item }) => (
              <Pressable
                style={styles.exerciseRow}
                onPress={() => handleSelect(item)}
              >
                <Text style={styles.exerciseName}>{item.name}</Text>
                {item.isCustom && <Text style={styles.customTag}>Custom</Text>}
              </Pressable>
            )}
            style={{ marginTop: spacing.sm }}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.lg,
    height: "80%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  closeText: {
    ...typography.bodyBold,
    color: colors.primaryLight,
  },
  searchInput: {
    backgroundColor: colors.surfaceFlat,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    color: colors.textPrimary,
    ...typography.body,
    borderWidth: 1,
    borderColor: colors.border,
  },
  customButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginTop: spacing.sm,
  },
  customButtonText: {
    ...typography.bodyBold,
    color: colors.textPrimary,
  },
  sectionHeader: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  exerciseRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  exerciseName: {
    ...typography.body,
    color: colors.textPrimary,
  },
  customTag: {
    ...typography.small,
    color: colors.primaryLight,
    backgroundColor: colors.surfaceFlat,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
});
