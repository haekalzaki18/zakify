// src/app/index.tsx
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import { useWorkouts } from "../context/WorkoutContext";
import { colors, spacing, typography } from "../theme/theme";
import { calculateSessionVolume } from "../utils/stats";

export default function HomeScreen() {
  const { workouts } = useWorkouts();

  const latestSession = workouts[0];
  const totalAllTime = workouts.reduce(
    (sum, s) => sum + calculateSessionVolume(s),
    0,
  );

  // Target mingguan sederhana: hitung sesi 7 hari terakhir
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const sessionsThisWeek = workouts.filter(
    (w) => new Date(w.date) >= sevenDaysAgo,
  ).length;
  const weeklyTarget = 5;
  const progress = Math.min(sessionsThisWeek / weeklyTarget, 1);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Zakify</Text>
      <Text style={styles.subtitle}>Progres latihan minggu ini</Text>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.cardLabel}>Target Mingguan</Text>
        <Text style={styles.cardValue}>
          {sessionsThisWeek} / {weeklyTarget} sesi
        </Text>
        <ProgressBar progress={progress} />
      </Card>

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statLabel}>Total Sesi</Text>
          <Text style={styles.statValue}>{workouts.length}</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statLabel}>Total Volume</Text>
          <Text style={styles.statValue}>
            {(totalAllTime / 1000).toFixed(1)}k kg
          </Text>
        </Card>
      </View>

      {latestSession && (
        <Card style={{ marginTop: spacing.md }}>
          <Text style={styles.cardLabel}>Latihan Terakhir</Text>
          <Text style={styles.cardValue}>{latestSession.title}</Text>

          {latestSession.exercises.map((ex, i) => (
            <Card key={i} variant="flat" style={{ marginTop: spacing.sm }}>
              <Text style={styles.nestedText}>
                {ex.name}: {ex.sets}x{ex.reps} @ {ex.weight}kg
              </Text>
            </Card>
          ))}
        </Card>
      )}
    </ScrollView>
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
  },
  cardLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  cardValue: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.md,
  },
  statCard: { flex: 1 },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  statValue: { ...typography.h2, color: colors.primaryLight },
  nestedText: { ...typography.body, color: colors.textPrimary },
});
