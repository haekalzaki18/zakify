// src/components/Card.tsx
import { StyleSheet, View, ViewStyle } from "react-native";
import { colors, radius, shadow, spacing } from "../theme/theme";

type CardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: "default" | "flat";
};

export default function Card({
  children,
  style,
  variant = "default",
}: CardProps) {
  return (
    <View
      style={[
        styles.base,
        variant === "flat" ? styles.flat : styles.default,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
  },
  default: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    ...shadow.card,
  },
  flat: {
    backgroundColor: colors.surfaceFlat,
    borderColor: "transparent",
  },
});
