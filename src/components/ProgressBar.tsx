// src/components/ProgressBar.tsx
import { StyleSheet, View } from "react-native";
import { colors } from "../theme/theme";

type ProgressBarProps = {
  progress: number;
  height?: number;
  color?: string;
};

export default function ProgressBar({
  progress,
  height = 10,
  color = colors.primary,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      <View
        style={[
          styles.fill,
          {
            width: `${clamped * 100}%`,
            backgroundColor: color,
            borderRadius: height / 2,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: "100%",
    backgroundColor: colors.border,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
  },
});
