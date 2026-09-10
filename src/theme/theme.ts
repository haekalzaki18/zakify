// src/theme/theme.ts
import { Platform } from "react-native";
export const colors = {
  // Base
  background: "#0F0F17",
  surface: "#1A1A26",
  surfaceFlat: "#23232F",
  border: "#2E2E3D",

  // Brand — ungu ke biru
  primary: "#7B61FF",
  primaryLight: "#A78BFA",
  primaryDark: "#5B45D6",
  secondary: "#4E9FFF",

  // Gradient pair (dipakai di komponen yang butuh gradasi)
  gradientStart: "#7B61FF",
  gradientEnd: "#4E9FFF",

  // Semantic
  success: "#00D9A3",
  warning: "#FFB84D",
  danger: "#FF5C6C",

  // Text
  textPrimary: "#FFFFFF",
  textSecondary: "#9B9BB0",
  textMuted: "#6B6B80",
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const typography = {
  h1: { fontSize: 28, fontWeight: "700" as const },
  h2: { fontSize: 22, fontWeight: "700" as const },
  h3: { fontSize: 18, fontWeight: "600" as const },
  body: { fontSize: 15, fontWeight: "400" as const },
  bodyBold: { fontSize: 15, fontWeight: "600" as const },
  caption: { fontSize: 13, fontWeight: "400" as const },
  small: { fontSize: 11, fontWeight: "500" as const },
};

export const shadow = {
  card: Platform.select({
    web: {
      boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.25)",
    },
    default: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 12,
      elevation: 4,
    },
  }),
};
