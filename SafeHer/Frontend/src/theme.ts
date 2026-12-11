import { StyleSheet } from "react-native";

export const colors = {
  bg: "#0C0E12",
  surface: "#151820",
  card: "#1D212B",
  primary: "#E11D48",
  accent: "#F43F5E",
  text: "#F4F5F7",
  muted: "#9CA3AF",
  border: "#2A2F3D",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 };
export const fonts = { bold: "System", regular: "System" };

export const makeStyles = <T extends StyleSheet.NamedStyles<T>>(
  fn: (c: typeof colors) => T
) => {
  const created = StyleSheet.create(fn(colors));
  return () => created;
};
