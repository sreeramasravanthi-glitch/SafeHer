// Small shared UI kit for SafeHer — themed, touch-friendly, testID-ready.

import type { ReactNode } from "react";
import { Linking, Pressable, ScrollView, Text, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import { makeStyles, radius, spacing, fonts, useTheme } from "@/src/theme";

// ---- Screen ------------------------------------------------------------------
export function Screen({
  children,
  scroll = false,
  style,
  contentStyle,
  contentContainerStyle,
}: {
  children: ReactNode;
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
}) {
  const insets = useSafeAreaInsets();
  const s = useStyles();
  if (scroll) {
    return (
      <View style={[s.flex, s.bg, style]}>
        <ScrollView
          contentContainerStyle={[
            { paddingTop: insets.top, paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
            contentContainerStyle,
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      </View>
    );
  }
  return (
    <View style={[s.flex, s.bg, { paddingTop: insets.top, paddingHorizontal: spacing.lg }, style, contentStyle]}>
      {children}
    </View>
  );
}

// ---- Header ---------------------------------------------------------------------
export function Header({
  title,
  subtitle,
  right,
  back = true,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  back?: boolean;
}) {
  const router = useRouter();
  const s = useStyles();
  return (
    <View style={s.headerRow}>
      {back && (
        <Pressable
          testID="header-back-button"
          onPress={() => router.back()}
          hitSlop={12}
          style={s.backBtn}
        >
          <Ionicons name="chevron-back" size={24} color="#F4F5F7" />
        </Pressable>
      )}
      <View style={s.headerTitles}>
        <Text style={s.headerTitle} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text style={s.headerSubtitle} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

// ---- Btn -------------------------------------------------------------------------
export function Btn({
  label,
  onPress,
  variant = "primary",
  icon,
  testID,
  disabled,
  small,
  style,
}: {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger" | "success" | "ghost";
  icon?: string;
  testID: string;
  disabled?: boolean;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  const s = useStyles();
  const bg =
    variant === "primary"
      ? colors.brandPrimary
      : variant === "danger"
        ? colors.error
        : variant === "success"
          ? colors.success
          : variant === "ghost"
            ? "transparent"
            : colors.surfaceTertiary;
  const fg =
    variant === "secondary"
      ? colors.onSurfaceSecondary
      : variant === "ghost"
        ? colors.onSurface
        : colors.onBrandPrimary;
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        s.btn,
        small && s.btnSmall,
        { backgroundColor: bg, borderWidth: variant === "ghost" ? 1 : 0, borderColor: colors.border },
        disabled && { opacity: 0.45 },
        pressed && { opacity: 0.8 },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon as any} size={small ? 16 : 18} color={fg} /> : null}
      <Text style={[s.btnLabel, small && s.btnLabelSmall, { color: fg }]}>{label}</Text>
    </Pressable>
  );
}

// ---- Card -------------------------------------------------------------------------
export function Card({
  children,
  onPress,
  testID,
  style,
  activeOpacity = 0.7,
}: {
  children: ReactNode;
  onPress?: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
  activeOpacity?: number;
}) {
  const s = useStyles();
  if (onPress) {
    return (
      <Pressable testID={testID} onPress={onPress} style={({ pressed }) => [s.card, style, pressed && { opacity: activeOpacity }]}>
        {children}
      </Pressable>
    );
  }
  return (
    <View testID={testID} style={[s.card, style]}>
      {children}
    </View>
  );
}

// ---- Chip (fixed 36pt, never squashed — scrolls off the right edge) -----------------
export function Chip({
  label,
  active,
  onPress,
  testID,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  testID: string;
}) {
  const { colors } = useTheme();
  const s = useStyles();
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      style={[
        s.chip,
        {
          backgroundColor: active ? colors.brandPrimary : colors.surfaceTertiary,
          borderColor: active ? colors.brandPrimary : colors.border,
        },
      ]}
    >
      <Text style={[s.chipLabel, { color: active ? colors.onBrandPrimary : colors.onSurfaceTertiary }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

// ---- Field ----------------------------------------------------------------------------
export function Field({
  label,
  testID,
  ...input
}: { label: string; testID: string } & TextInputProps) {
  const s = useStyles();
  return (
    <View>
      <Text style={s.fieldLabel}>{label}</Text>
      <TextInput
        testID={testID}
        style={s.input}
        placeholderTextColor="#8C93A3"
        {...input}
      />
    </View>
  );
}

// ---- Empty state -----------------------------------------------------------------------
export function Empty({ icon, title, text }: { icon: string; title: string; text: string }) {
  const { colors } = useTheme();
  const s = useStyles();
  return (
    <View style={s.empty}>
      <Ionicons name={icon as any} size={40} color={colors.muted} />
      <Text style={s.emptyTitle}>{title}</Text>
      <Text style={s.emptyText}>{text}</Text>
    </View>
  );
}

// ---- Section label -----------------------------------------------------------------------
export function SectionLabel({ children }: { children: ReactNode }) {
  const s = useStyles();
  return <Text style={s.sectionLabel}>{children}</Text>;
}

// ---- Offline badge -------------------------------------------------------------------------
export function OfflineBadge() {
  const s = useStyles();
  return (
    <View style={s.offlineBadge} testID="offline-badge">
      <View style={s.offlineDot} />
      <Text style={s.offlineText}>Works offline</Text>
    </View>
  );
}

// Phone dial helper
export function callNumber(number: string) {
  Linking.openURL(`tel:${number}`).catch(() => {});
}

const useStyles = makeStyles((colors) => ({
  flex: { flex: 1 },
  bg: { backgroundColor: colors.surface },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingBottom: spacing.md,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitles: { flex: 1 },
  headerTitle: {
    color: colors.onSurface,
    fontFamily: fonts.display,
    fontSize: 26,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    color: colors.muted,
    fontFamily: fonts.text,
    fontSize: 12,
    marginTop: 2,
  },

  btn: {
    minHeight: 52,
    borderRadius: radius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  btnSmall: { minHeight: 40, paddingHorizontal: spacing.md },
  btnLabel: { color: colors.onBrandPrimary, fontFamily: fonts.text, fontSize: 15, fontWeight: "700" },
  btnLabelSmall: { fontSize: 13 },

  card: {
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },

  chip: {
    height: 36,
    flexShrink: 0,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  chipLabel: { fontSize: 13, fontFamily: fonts.text, fontWeight: "600" },

  fieldLabel: {
    color: colors.onSurfaceTertiary,
    fontFamily: fonts.text,
    fontSize: 12,
    fontWeight: "600",
    marginBottom: spacing.sm,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  input: {
    backgroundColor: colors.surfaceTertiary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.onSurface,
    fontFamily: fonts.text,
    fontSize: 15,
    paddingHorizontal: spacing.md,
    minHeight: 52,
  },

  empty: { alignItems: "center", paddingVertical: spacing["3xl"], gap: spacing.sm },
  emptyTitle: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 20 },
  emptyText: {
    color: colors.muted,
    fontFamily: fonts.text,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
  },

  sectionLabel: {
    color: colors.muted,
    fontFamily: fonts.text,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },

  offlineBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.surfaceTertiary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    height: 28,
    alignSelf: "flex-start",
  },
  offlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.success },
  offlineText: { color: colors.onSurfaceTertiary, fontSize: 11, fontFamily: fonts.text, fontWeight: "600" },
}));
