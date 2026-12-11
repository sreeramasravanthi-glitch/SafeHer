import { StyleSheet } from "react-native";

export const colors = {
  bg: "#0F0B14",
  surface: "#1A1423",
  card: "#231B2E",
  primary: "#E11D48",
  accent: "#F43F5E",
  text: "#FFFFFF",
  muted: "#A1A1AA",
  border: "#322840",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 };
export const fonts = { bold: "System", regular: "System" };

export const makeStyles = <T extends StyleSheet.NamedStyles<T>>(
  fn: (c: typeof colors) => T
) => StyleSheet.create(fn(colors));
