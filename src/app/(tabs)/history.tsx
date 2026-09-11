// src/app/(tabs)/history.tsx
import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Card from "../../components/Card";
import { useWorkouts } from "../../context/WorkoutContext";
import { WorkoutSession } from "../../data/workouts";
import { colors, spacing, typography } from "../../theme/theme";
import { showConfirm } from "../../utils/confirm";

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function WorkoutCard({
  session,
  onEdit,
  onDelete,
}: {
  session: WorkoutSession;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <Card style={styles.sessionCard}>
      <View style={styles.cardHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.sessionDate}>{formatDate(session.date)}</Text>
          <Text style={styles.sessionTitle}>{session.title}</Text>
        </View>
        <View style={styles.actionRow}>
          <Pressable onPress={onEdit} style={styles.actionButton}>
            <Text style={styles.editText}>Edit</Text>
          </Pressable>
          <Pressable onPress={onDelete} style={styles.actionButton}>
            <Text style={styles.deleteText}>Hapus</Text>
          </Pressable>
        </View>
      </View>

      {session.exercises.map((ex, i) => (
        <Card key={i} variant="flat" style={styles.exerciseRow}>
          <Text style={styles.exerciseText}>
            {ex.name}: {ex.sets}x{ex.reps} @ {ex.weight}kg
          </Text>
        </Card>
      ))}
    </Card>
  );
}

export default function HistoryScreen() {
  const { workouts, deleteWorkout } = useWorkouts();

  function handleDelete(session: WorkoutSession) {
    showConfirm(
      {
        title: "Hapus Sesi",
        message: `Yakin ingin menghapus "${session.title}"? Tindakan ini tidak bisa dibatalkan.`,
      },
      () => deleteWorkout(session.id),
    );
  }

  function handleEdit(session: WorkoutSession) {
    router.push({
      pathname: "/edit/[id]",
      params: { id: session.id },
    });
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={workouts}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <>
          <Text style={styles.title}>Riwayat Latihan</Text>
          <Text style={styles.subtitle}>{workouts.length} sesi tercatat</Text>
        </>
      }
      ListEmptyComponent={
        <Text style={styles.emptyText}>Belum ada sesi latihan tercatat.</Text>
      }
      renderItem={({ item }) => (
        <WorkoutCard
          session={item}
          onEdit={() => handleEdit(item)}
          onDelete={() => handleDelete(item)}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  title: { ...typography.h1, color: colors.textPrimary },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  sessionCard: {},
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  sessionDate: { ...typography.caption, color: colors.textSecondary },
  sessionTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  actionRow: { flexDirection: "row", gap: spacing.md },
  actionButton: { paddingVertical: spacing.xs, paddingHorizontal: spacing.xs },
  editText: { ...typography.caption, color: colors.primaryLight },
  deleteText: { ...typography.caption, color: colors.danger },
  exerciseRow: { marginTop: spacing.sm },
  exerciseText: { ...typography.body, color: colors.textPrimary },
  emptyText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
    paddingVertical: spacing.xl,
  },
});
