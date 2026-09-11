// src/app/(tabs)/stats.tsx
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Card from "../../components/Card";
import LineChart from "../../components/LineChart";
import { useWorkouts } from "../../context/WorkoutContext";
import { colors, spacing, typography } from "../../theme/theme";
import { calculateSessionVolume, getWeeklyVolumes } from "../../utils/stats";

export default function StatsScreen() {
  const { workouts } = useWorkouts();

  const weeklyVolumes = getWeeklyVolumes(workouts);
  const chartData = weeklyVolumes.map((w) => ({
    label: w.displayLabel,
    value: w.totalVolume,
  }));

  const totalAllTime = workouts.reduce(
    (sum, s) => sum + calculateSessionVolume(s),
    0,
  );
  const avgPerSession =
    workouts.length > 0 ? Math.round(totalAllTime / workouts.length) : 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Statistik</Text>
      <Text style={styles.subtitle}>Volume latihan dari waktu ke waktu</Text>

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={styles.statLabel}>Total Volume</Text>
          <Text style={styles.statValue}>
            {(totalAllTime / 1000).toFixed(1)}k kg
          </Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statLabel}>Rata-rata/Sesi</Text>
          <Text style={styles.statValue}>
            {(avgPerSession / 1000).toFixed(1)}k kg
          </Text>
        </Card>
      </View>

      <Card style={{ marginTop: spacing.md }}>
        <Text style={styles.cardLabel}>Volume Mingguan</Text>
        {chartData.length > 1 ? (
          <LineChart data={chartData} />
        ) : (
          <Text style={styles.emptyText}>
            Perlu minimal 2 minggu data untuk menampilkan grafik.
          </Text>
        )}
      </Card>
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
    marginBottom: spacing.lg,
  },
  statsRow: { flexDirection: "row", gap: spacing.md },
  statCard: { flex: 1 },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  statValue: { ...typography.h2, color: colors.primaryLight },
  cardLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
    paddingVertical: spacing.lg,
  },
});
