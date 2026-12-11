// Reusable 4-digit PIN keypad with masked dots and haptic feedback.

import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import * as Haptics from "expo-haptics";
import Ionicons from "@react-native-vector-icons/ionicons";
import { makeStyles, radius, spacing, fonts } from "@/src/theme";

export function PinPad({
  title,
  subtitle,
  error,
  onComplete,
  testPrefix = "pin",
  disabled = false,
}: {
  title: string;
  subtitle?: string;
  error?: string | null;
  onComplete: (pin: string) => void;
  testPrefix?: string;
  disabled?: boolean;
}) {
  const [digits, setDigits] = useState<number[]>([]);
  const s = useStyles();

  useEffect(() => {
    if (error) setDigits([]);
  }, [error]);

  function press(d: number) {
    if (disabled || digits.length >= 4) return;
    Haptics.selectionAsync();
    const next = [...digits, d];
    setDigits(next);
    if (next.length === 4) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      setTimeout(() => onComplete(next.join("")), 120);
    }
  }

  function del() {
    if (disabled) return;
    Haptics.selectionAsync();
    setDigits((d) => d.slice(0, -1));
  }

  return (
    <View style={s.wrap}>
      <Text style={s.title}>{title}</Text>
      {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}

      <View style={s.dotsRow}>
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={[s.dot, digits.length > i && s.dotFilled]} testID={`${testPrefix}-dot-${i + 1}`} />
        ))}
      </View>

      {error ? (
        <Text style={s.error} testID={`${testPrefix}-error`}>
          {error}
        </Text>
      ) : (
        <Text style={s.errorPlaceholder}> </Text>
      )}

      <View style={s.keypad}>
        {[
          [1, 2, 3],
          [4, 5, 6],
          [7, 8, 9],
        ].map((row, ri) => (
          <View key={ri} style={s.keyRow}>
            {row.map((d) => (
              <Pressable
                key={d}
                testID={`${testPrefix}-key-${d}`}
                onPress={() => press(d)}
                style={({ pressed }) => [s.key, pressed && s.keyPressed]}
              >
                <Text style={s.keyText}>{d}</Text>
              </Pressable>
            ))}
          </View>
        ))}
        <View style={s.keyRow}>
          <View style={s.key} />
          <Pressable
            testID={`${testPrefix}-key-0`}
            onPress={() => press(0)}
            style={({ pressed }) => [s.key, pressed && s.keyPressed]}
          >
            <Text style={s.keyText}>0</Text>
          </Pressable>
          <Pressable
            testID={`${testPrefix}-key-delete`}
            onPress={del}
            style={({ pressed }) => [s.key, pressed && s.keyPressed]}
          >
            <Ionicons name="backspace-outline" size={26} color="#F4F5F7" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  wrap: { alignItems: "center" },
  title: {
    color: colors.onSurface,
    fontFamily: fonts.display,
    fontSize: 28,
    textAlign: "center",
  },
  subtitle: {
    color: colors.muted,
    fontFamily: fonts.text,
    fontSize: 13,
    textAlign: "center",
    marginTop: spacing.sm,
    lineHeight: 20,
    paddingHorizontal: spacing.xl,
  },
  dotsRow: { flexDirection: "row", gap: spacing.lg, marginTop: spacing.xl },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.onSurfaceTertiary,
  },
  dotFilled: { backgroundColor: colors.brandPrimary, borderColor: colors.brandPrimary },
  error: {
    color: colors.error,
    fontFamily: fonts.text,
    fontSize: 13,
    marginTop: spacing.md,
    minHeight: 18,
  },
  errorPlaceholder: { minHeight: 18, marginTop: spacing.md },
  keypad: { marginTop: spacing.lg, gap: spacing.md },
  keyRow: { flexDirection: "row", gap: spacing.xl, justifyContent: "center" },
  key: {
    width: 72,
    height: 60,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  keyPressed: { backgroundColor: colors.surfaceTertiary, transform: [{ scale: 0.96 }] },
  keyText: {
    color: colors.onSurface,
    fontFamily: fonts.display,
    fontSize: 26,
  },
}));
