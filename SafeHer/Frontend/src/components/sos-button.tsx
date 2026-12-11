// The double-press SOS panic button with pulsing urgency rings.

import { useEffect, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { makeStyles, radius, fonts } from "@/src/theme";

export function SosButton() {
  const router = useRouter();
  const [armed, setArmed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const p = useSharedValue(0);

  useEffect(() => {
    p.value = withRepeat(withTiming(1, { duration: 1600, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(p);
  }, []);

  const ring1 = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + p.value * 0.5 }],
    opacity: 0.55 * (1 - p.value),
  }));
  const ring2 = useAnimatedStyle(() => {
    const q = (p.value + 0.5) % 1;
    return { transform: [{ scale: 1 + q * 0.5 }], opacity: 0.55 * (1 - q) };
  });

  function press() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    if (armed) {
      if (timer.current) clearTimeout(timer.current);
      setArmed(false);
      router.push("/sos");
      return;
    }
    setArmed(true);
    timer.current = setTimeout(() => setArmed(false), 2600);
  }

  const s = useStyles();
  return (
    <View style={s.wrap}>
      <View style={s.ringsWrap} pointerEvents="none">
        <Animated.View style={[s.ring, ring1]} />
        <Animated.View style={[s.ring, ring2]} />
      </View>
      <Pressable
        testID="sos-button"
        onPress={press}
        style={({ pressed }) => [s.button, pressed && { transform: [{ scale: 0.97 }] }]}
      >
        <Text style={s.label}>{armed ? "AGAIN" : "SOS"}</Text>
      </Pressable>
      <Text style={[s.hint, armed && s.hintArmed]} testID="sos-hint">
        {armed ? "Tap again to send your SOS" : "Press twice — siren + SMS to trusted contacts"}
      </Text>
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  wrap: { alignItems: "center", justifyContent: "center" },
  ringsWrap: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    width: 260,
    height: 260,
  },
  ring: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: radius.pill,
    borderWidth: 3,
    borderColor: colors.brandPrimary,
  },
  button: {
    width: 190,
    height: 190,
    borderRadius: radius.pill,
    backgroundColor: colors.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "rgba(232, 56, 46, 0.35)",
    shadowColor: colors.brandPrimary,
    shadowOpacity: 0.5,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
  },
  label: {
    color: colors.onBrandPrimary,
    fontFamily: fonts.display,
    fontSize: 68,
    letterSpacing: 4,
  },
  hint: {
    color: colors.muted,
    fontFamily: fonts.text,
    fontSize: 13,
    marginTop: spacing2(),
    textAlign: "center",
    lineHeight: 20,
  },
  hintArmed: { color: colors.brandPrimary, fontWeight: "700" },
}));

// small local helper to avoid importing spacing twice with different names
function spacing2() {
  return 16;
}
