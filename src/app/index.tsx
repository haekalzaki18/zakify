// src/app/index.tsx
import { ScrollView, StyleSheet, Text } from "react-native";
import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";
import { colors, spacing, typography } from "../theme/theme";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Gym Tracker</Text>
      <Text style={styles.subtitle}>Progres latihan minggu ini</Text>

      <Card style={{ marginTop: spacing.lg }}>
        <Text style={styles.cardLabel}>Target Mingguan</Text>
        <Text style={styles.cardValue}>4 / 5 sesi</Text>
        <ProgressBar progress={0.8} />
      </Card>

      <Card style={{ marginTop: spacing.md }}>
        <Text style={styles.cardLabel}>Latihan Terakhir</Text>
        <Text style={styles.cardValue}>Push Day — Kemarin</Text>

        <Card variant="flat" style={{ marginTop: spacing.sm }}>
          <Text style={styles.nestedText}>Bench Press: 4x8 @ 60kg</Text>
        </Card>
        <Card variant="flat" style={{ marginTop: spacing.sm }}>
          <Text style={styles.nestedText}>Shoulder Press: 3x10 @ 20kg</Text>
        </Card>
      </Card>
    </ScrollView>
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
  nestedText: {
    ...typography.body,
    color: colors.textPrimary,
  },
});
