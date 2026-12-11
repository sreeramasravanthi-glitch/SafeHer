import { StyleSheet } from "react-native";

export const colors = {
  bg: "#0C0E12",
  bgElevated: "#151820",
  surface: "#151820",
  surfaceElevated: "#1D212B",
  card: "#1D212B",
  primary: "#E11D48",
  primaryMuted: "rgba(225, 29, 72, 0.16)",
  accent: "#F43F5E",
  text: "#F4F5F7",
  ink: "#F4F5F7",
  inkMuted: "#9CA3AF",
  muted: "#9CA3AF",
  subtle: "#6B7280",
  border: "#2A2F3D",
  borderSubtle: "#1F2430",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 40 };
export const radius = { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 };
export const fonts = {
  bold: "System",
  medium: "System",
  regular: "System",
  display: "System",
  body: "System",
};

export const theme = {
  colors,
  spacing,
  radius,
  fonts,
  dark: true,
};

export function useTheme() {
  return theme;
}

export const makeStyles = <T extends StyleSheet.NamedStyles<T>>(
  fn: (c: typeof colors) => T
) => {
  const created = StyleSheet.create(fn(colors));
  return () => created;
};
