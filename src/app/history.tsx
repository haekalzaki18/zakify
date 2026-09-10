// src/app/history.tsx
import { FlatList, StyleSheet, Text, View } from "react-native";
import Card from "../components/Card";
import { useWorkouts } from "../context/WorkoutContext";
import { WorkoutSession } from "../data/workouts";
import { colors, spacing, typography } from "../theme/theme";

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function WorkoutCard({ session }: { session: WorkoutSession }) {
  return (
    <Card style={styles.sessionCard}>
      <Text style={styles.sessionDate}>{formatDate(session.date)}</Text>
      <Text style={styles.sessionTitle}>{session.title}</Text>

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
  const { workouts } = useWorkouts();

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
      renderItem={({ item }) => <WorkoutCard session={item} />}
      ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  sessionCard: {},
  sessionDate: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  sessionTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  exerciseRow: {
    marginTop: spacing.sm,
  },
  exerciseText: {
    ...typography.body,
    color: colors.textPrimary,
  },
});
