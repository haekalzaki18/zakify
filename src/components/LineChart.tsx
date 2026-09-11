// src/components/LineChart.tsx
import { Fragment } from "react";
import { StyleSheet, Text, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Stop,
  Text as SvgText,
} from "react-native-svg";
import { colors, spacing, typography } from "../theme/theme";

type LineChartData = {
  label: string;
  value: number;
};

type LineChartProps = {
  data: LineChartData[];
  height?: number;
};

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return "";

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];
    const midX = (current.x + next.x) / 2;

    path += ` C ${midX} ${current.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
  }

  return path;
}

export default function LineChart({ data, height = 220 }: LineChartProps) {
  const width = 340;
  const paddingX = 16;
  const paddingTop = 28;
  const paddingBottom = 32;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingTop - paddingBottom;

  const maxValue = Math.max(...data.map((d) => d.value), 1);
  const niceMax = Math.ceil(maxValue / 1000) * 1000 || 1000;

  const points = data.map((item, index) => {
    const x = paddingX + (index / Math.max(data.length - 1, 1)) * chartWidth;
    const y = paddingTop + chartHeight - (item.value / niceMax) * chartHeight;
    return { x, y, value: item.value, label: item.label };
  });

  const linePath = buildSmoothPath(points);
  const areaPath =
    points.length > 1
      ? `${linePath} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`
      : "";

  const gridLines = [0, 0.33, 0.66, 1].map((ratio) => {
    const y = paddingTop + chartHeight * (1 - ratio);
    const value = Math.round(niceMax * ratio);
    return { y, value };
  });

  return (
    <View>
      <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <LinearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.primary} stopOpacity={0.35} />
            <Stop offset="1" stopColor={colors.primary} stopOpacity={0} />
          </LinearGradient>
        </Defs>

        {gridLines.map((line, i) => (
          <Fragment key={i}>
            <Line
              x1={paddingX}
              y1={line.y}
              x2={width - paddingX}
              y2={line.y}
              stroke={colors.border}
              strokeWidth={1}
              strokeDasharray={i === 0 ? undefined : "4,4"}
            />
            <SvgText
              x={paddingX}
              y={line.y - 6}
              fontSize={10}
              fill={colors.textMuted}
            >
              {line.value >= 1000 ? `${line.value / 1000}k` : line.value}
            </SvgText>
          </Fragment>
        ))}

        {areaPath !== "" && <Path d={areaPath} fill="url(#areaGradient)" />}

        <Path
          d={linePath}
          fill="none"
          stroke={colors.primary}
          strokeWidth={3}
          strokeLinecap="round"
        />

        {points.map((p, i) => (
          <Fragment key={i}>
            <Circle
              cx={p.x}
              cy={p.y}
              r={5}
              fill={colors.background}
              stroke={colors.primaryLight}
              strokeWidth={2.5}
            />
            <SvgText
              x={p.x}
              y={p.y - 14}
              fontSize={11}
              fontWeight="bold"
              fill={colors.textPrimary}
              textAnchor="middle"
            >
              {p.value >= 1000 ? `${(p.value / 1000).toFixed(1)}k` : p.value}
            </SvgText>
          </Fragment>
        ))}
      </Svg>

      <View style={styles.labelRow}>
        {points.map((p, i) => (
          <Text key={i} style={styles.xLabel}>
            {p.label}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    marginTop: -spacing.sm,
  },
  xLabel: {
    ...typography.small,
    color: colors.textMuted,
  },
});
