// SafeHer theme — Dark-First Utility (obsidian + signal red / orange).
// The same dark palette in both schemes so the look never shifts mid-crisis.
// Keys match the "color" block of /app/design_guidelines.json.

import { useMemo } from "react";
import { Appearance, useColorScheme, type ImageStyle, type TextStyle, type ViewStyle } from "react-native";

export type ColorScheme = "light" | "dark";

const dark = {
  // Surfaces
  surface: "#0C0E12",
  onSurface: "#F4F5F7",
  surfaceSecondary: "#161920",
  onSurfaceSecondary: "#F4F5F7",
  surfaceTertiary: "#202430",
  onSurfaceTertiary: "#9BA1AF",
  surfaceInverse: "#FFFFFF",
  onSurfaceInverse: "#0C0E12",
  muted: "#8C93A3",

  // Brand
  brand: "#E8382E",
  onBrand: "#FFFFFF",
  brandPrimary: "#E8382E",
  onBrandPrimary: "#FFFFFF",
  brandSecondary: "#F97316",
  onBrandSecondary: "#FFFFFF",
  brandTertiary: "rgba(232, 56, 46, 0.15)",
  onBrandTertiary: "#FF8A84",

  // Status
  success: "#10B981",
  onSuccess: "#FFFFFF",
  warning: "#F59E0B",
  onWarning: "#FFFFFF",
  error: "#EF4444",
  onError: "#FFFFFF",
  info: "#3B82F6",
  onInfo: "#FFFFFF",

  // Lines
  border: "#222733",
  borderStrong: "#E8382E",
  divider: "#1A1E29",
};

export type ThemeColors = typeof dark;

export const defaultScheme: ColorScheme = "dark";

export const themes: { light: ThemeColors; dark?: ThemeColors } = { light: dark, dark };

export function setColorScheme(scheme: ColorScheme | null) {
  Appearance.setColorScheme?.(scheme ?? "unspecified");
}

setColorScheme?.("dark");

export function useTheme(): { scheme: ColorScheme; colors: ThemeColors } {
  const system = useColorScheme();
  const scheme: ColorScheme =
    (system === "light" || system === "dark") && themes[system] ? system : defaultScheme;
  return { scheme, colors: themes[scheme] ?? themes.light };
}

export function makeStyles<T extends Record<string, ViewStyle | TextStyle | ImageStyle>>(
  factory: (colors: ThemeColors) => T,
): () => T {
  return function useStyles(): T {
    const { colors } = useTheme();
    return useMemo(() => factory(colors), [colors]);
  };
}

// Spacing & radius tokens (from design_guidelines.json)
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
  "3xl": 48,
} as const;

export const radius = {
  sm: 6,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

// Fonts bundled with expo-font in app/_layout.tsx
export const fonts = {
  display: "BarlowCondensed-Bold",
  text: "Satoshi-Regular",
} as const;
