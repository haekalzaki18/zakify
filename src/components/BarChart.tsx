// src/components/BarChart.tsx
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "../theme/theme";

type BarChartData = {
  label: string;
  value: number;
};

type BarChartProps = {
  data: BarChartData[];
  height?: number;
};

export default function BarChart({ data, height = 160 }: BarChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  return (
    <View style={[styles.container, { height }]}>
      {data.map((item, index) => {
        const barHeight = (item.value / maxValue) * (height - 32);
        return (
          <View key={index} style={styles.barColumn}>
            <Text style={styles.valueLabel}>
              {item.value >= 1000
                ? `${(item.value / 1000).toFixed(1)}k`
                : item.value}
            </Text>
            <View style={styles.barTrack}>
              <View style={[styles.bar, { height: Math.max(barHeight, 4) }]} />
            </View>
            <Text style={styles.xLabel}>{item.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-around",
    paddingTop: spacing.sm,
  },
  barColumn: {
    flex: 1,
    alignItems: "center",
  },
  valueLabel: {
    ...typography.small,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  barTrack: {
    width: "60%",
    justifyContent: "flex-end",
  },
  bar: {
    backgroundColor: colors.primary,
    borderTopLeftRadius: radius.sm,
    borderTopRightRadius: radius.sm,
    width: "100%",
  },
  xLabel: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
});
